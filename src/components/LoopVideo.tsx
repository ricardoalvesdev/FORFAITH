"use client";

import { useEffect, useRef } from "react";

/** Silent looping clip that plays only on screen, and stays on its still for people who prefer less motion. */
export function LoopVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { rootMargin: "150px" });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} preload="none" muted loop playsInline role="img" aria-label={label} className={className} />;
}
