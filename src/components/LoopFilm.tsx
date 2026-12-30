"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short silent film that loops while it is on screen, with a button to pause it.
 * People who ask for less motion see the still until they press play.
 */
export function LoopFilm({ src, still, label, className = "" }: { src: string; still: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!held.current) video.play().catch(() => {});
    }, { rootMargin: "150px" });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    held.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <video ref={ref} src={src} poster={still} aria-label={label} className="absolute inset-0 h-full w-full object-cover" preload="none" muted loop playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"} className="absolute bottom-4 left-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-white sm:bottom-5 sm:left-5">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.8v10.4L13 8z" />}
        </svg>
      </button>
    </div>
  );
}
