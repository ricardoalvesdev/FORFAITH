"use client";

import { useEffect, useRef } from "react";

/** Seconds the film takes to come up from the dark background at the start of each loop. */
const FADE_IN = 1.2;

/**
 * Silent looping background video that loads and plays only near the screen.
 * The film ends on black, so each loop fades up from black too: without that, the restart flashes.
 * Phones get their own upright cut, so the closing title fits the narrow frame.
 * The still is used only when the film will not play (reduced motion, or autoplay blocked).
 */
export function AmbientVideo({ src, phoneSrc, still, className = "" }: { src: string; phoneSrc: string; still: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const showStill = () => {
      video.poster = still;
      video.style.opacity = "1";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return showStill();

    let frame = 0;
    const fade = () => {
      // Hidden before the restart, while the film is already black, so its first bright frame never shows.
      const ending = video.duration - video.currentTime < 0.25;
      video.style.opacity = ending ? "0" : String(Math.min(1, video.currentTime / FADE_IN));
      frame = requestAnimationFrame(fade);
    };
    const stop = () => cancelAnimationFrame(frame);

    const io = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) {
        frame = requestAnimationFrame(fade);
        video.play().catch((error: DOMException) => {
          if (error.name !== "NotAllowedError") return;
          stop();
          showStill();
        });
      } else video.pause();
    }, { rootMargin: "200px" });
    io.observe(video);

    return () => {
      stop();
      io.disconnect();
    };
  }, [still]);

  // Its own layer, so the frosted header passing over it does not force repaints.
  return (
    <video ref={ref} className={`will-change-[opacity] ${className}`} style={{ opacity: 0 }} preload="none" muted loop playsInline aria-hidden>
      <source src={phoneSrc} media="(max-width: 600px)" type="video/mp4" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
