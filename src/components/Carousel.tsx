"use client";

import { useEffect, useRef, useState } from "react";

/** Horizontal snap carousel with prev/next buttons. Children are the slides. */
export function Carousel({ children, label }: { children: React.ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const by = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative" role="region" aria-label={label}>
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth scroll-px-4 px-4 pb-2 sm:scroll-px-6 sm:px-6 [&>*]:w-[72%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[40%] lg:[&>*]:w-[calc((min(100vw,1600px)-5.25rem)/4)]">
        {children}
      </div>
      <div className="mx-auto mt-6 flex max-w-[1600px] justify-end gap-2 px-4 sm:px-6">
        <button type="button" onClick={() => by(-1)} disabled={edge.start} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-ink rounded-none disabled:opacity-30">←</button>
        <button type="button" onClick={() => by(1)} disabled={edge.end} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:border-ink rounded-none disabled:opacity-30">→</button>
      </div>
    </div>
  );
}
