"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Product photos: swipe on phones, a grid on larger screens. Each one opens full screen. */
export function Gallery({ images, name, zoom }: { images: string[]; name: string; zoom?: number }) {
  const [opened, setOpened] = useState<number | null>(null);
  const odd = images.length % 2 === 1;

  return (
    <>
      <div className={`no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 sm:mx-0 sm:grid sm:gap-2 sm:overflow-visible sm:px-0 ${images.length > 2 ? "sm:grid-cols-2" : "sm:grid-cols-1 lg:mx-auto lg:w-full lg:max-w-[760px]"}`}>
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setOpened(i)} aria-label={`Open photo ${i + 1} of ${images.length} full screen`} className={`relative block aspect-[4/5] w-[88%] shrink-0 cursor-zoom-in snap-start overflow-hidden bg-paper-2 sm:w-auto ${i === 0 && odd ? "sm:col-span-2 sm:aspect-[8/7]" : ""}`}>
            <Image src={src} alt={i === 0 ? name : ""} fill priority={i === 0} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 88vw" style={i === 0 && zoom ? { scale: zoom } : undefined} className={i === 0 && odd ? "object-contain" : "object-cover"} />
          </button>
        ))}
      </div>
      {opened !== null && <Viewer images={images} name={name} start={opened} onClose={() => setOpened(null)} />}
    </>
  );
}

/** Which photo is enlarged, its size on screen, and the point (0 to 1) to centre on. */
type Zoom = { i: number; w: number; h: number; x: number; y: number };

function Viewer({ images, name, start, onClose }: { images: string[]; name: string; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState<Zoom | null>(null);

  useLayoutEffect(() => {
    const d = dialog.current!;
    const t = track.current!;
    if (!d.open) d.showModal();
    t.scrollTo({ left: start * t.clientWidth, behavior: "instant" });
  }, [start]);

  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    const reset = () => setZoom(null);
    root.style.overflow = "hidden";
    window.addEventListener("resize", reset);
    return () => {
      root.style.overflow = before;
      window.removeEventListener("resize", reset);
    };
  }, []);

  // Once enlarged, start from the spot that was tapped.
  useLayoutEffect(() => {
    if (!zoom) return;
    const slide = track.current!.children[zoom.i];
    slide.scrollTo({ left: zoom.x * zoom.w - slide.clientWidth / 2, top: zoom.y * zoom.h - slide.clientHeight / 2, behavior: "instant" });
  }, [zoom]);

  const close = () => dialog.current?.close();

  const go = (to: number) => {
    const t = track.current!;
    // The row can only move once the enlarged photo is back to normal size.
    flushSync(() => setZoom(null));
    t.scrollTo({ left: Math.max(0, Math.min(images.length - 1, to)) * t.clientWidth });
  };

  const tap = (e: React.MouseEvent<HTMLDivElement>, i: number) => {
    if (zoom) return setZoom(null);
    const box = e.currentTarget.getBoundingClientRect();
    const img = e.currentTarget.querySelector("img");
    if (!img?.naturalWidth) return;
    const fit = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    const w = img.naturalWidth * fit;
    const h = img.naturalHeight * fit;
    const x = (e.clientX - box.left - (box.width - w) / 2) / w;
    const y = (e.clientY - box.top - (box.height - h) / 2) / h;
    // The empty space around the photo closes the viewer.
    if (x < 0 || x > 1 || y < 0 || y > 1) return close();
    setZoom({ i, w: w * 2, h: h * 2, x, y });
  };

  // With a mouse, the enlarged photo follows the pointer. Fingers drag it instead.
  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const s = e.currentTarget;
    const box = s.getBoundingClientRect();
    s.scrollTo({
      left: ((e.clientX - box.left) / box.width) * (s.scrollWidth - s.clientWidth),
      top: ((e.clientY - box.top) / box.height) * (s.scrollHeight - s.clientHeight),
      behavior: "instant",
    });
  };

  const round = "absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-ink transition hover:bg-white disabled:pointer-events-none disabled:opacity-0";

  return (
    <dialog
      ref={dialog}
      aria-label={`${name}, photos`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          return close();
        }
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        go(index + (e.key === "ArrowRight" ? 1 : -1));
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-paper text-ink outline-none"
    >
      <div
        ref={track}
        onScroll={(e) => {
          const t = e.currentTarget;
          if (e.target === t && t.clientWidth) setIndex(Math.round(t.scrollLeft / t.clientWidth));
        }}
        className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden motion-safe:scroll-smooth"
      >
        {images.map((src, i) => {
          const big = zoom?.i === i ? zoom : null;
          return (
            <div key={src} onClick={(e) => tap(e, i)} onPointerMove={big ? follow : undefined} className={`no-scrollbar flex h-full w-full shrink-0 snap-center snap-always ${big ? "cursor-zoom-out overflow-auto overscroll-contain" : "cursor-zoom-in overflow-hidden"}`}>
              <div className="relative m-auto shrink-0" style={big ? { width: big.w, height: big.h } : { width: "100%", height: "100%" }}>
                <Image src={src} alt={`${name}, photo ${i + 1} of ${images.length}`} fill quality={90} sizes={big ? "200vw" : "100vw"} loading={Math.abs(i - index) < 2 ? "eager" : "lazy"} draggable={false} className="object-contain" />
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" onClick={close} aria-label="Close photos" className={`${round} right-3 top-3 sm:right-5 sm:top-5`}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M3 3l12 12M15 3L3 15" /></svg>
      </button>
      {images.length > 1 && (
        <>
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous photo" className={`${round} left-3 top-1/2 -translate-y-1/2 max-sm:hidden sm:left-5`}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M11.5 3l-6 6 6 6" /></svg>
          </button>
          <button type="button" onClick={() => go(index + 1)} disabled={index === images.length - 1} aria-label="Next photo" className={`${round} right-3 top-1/2 -translate-y-1/2 max-sm:hidden sm:right-5`}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><path d="M6.5 3l6 6-6 6" /></svg>
          </button>
          <p aria-live="polite" className="cap pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1.5">{index + 1} / {images.length}</p>
        </>
      )}
    </dialog>
  );
}
