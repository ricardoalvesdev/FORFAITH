"use client";

import { useEffect, useRef } from "react";

/** When the first synced turntable started. Every synced one follows this clock, so they always show the same angle. */
let clockStart: number | undefined;

/**
 * Silent turntable of a product. The first and last frames match, so it loops without a jump.
 * It loads and plays only near the screen; with reduced motion it stays on the still.
 * `synced` keeps several in step. Their files must be the same length.
 */
export function SpinVideo({ src, still, label, synced = false }: { src: string; still: string; label: string; synced?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const follow = () => {
      if (video.paused || video.seeking || video.readyState < 3) return;
      const length = video.duration;
      const now = performance.now() / 1000;
      clockStart ??= now - video.currentTime;
      // How far behind the clock this one is, the short way round the loop.
      let behind = (now - clockStart - video.currentTime) % length;
      if (behind > length / 2) behind -= length;
      if (behind < -length / 2) behind += length;
      if (Math.abs(behind) > 0.35) {
        // Far off, for example just scrolled into view: jump to the right angle.
        video.currentTime = (video.currentTime + behind + length) % length;
        video.playbackRate = 1;
      } else {
        // Slightly off: ease back in, too gently to notice.
        video.playbackRate = Math.abs(behind) < 0.015 ? 1 : 1 + Math.max(-0.1, Math.min(0.1, behind));
      }
    };

    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      // A browser that blocks autoplay simply keeps showing the still.
      if (entry.isIntersecting) {
        video.play().catch(() => {});
        if (synced) timer = window.setInterval(follow, 200);
      } else video.pause();
    }, { rootMargin: "200px" });
    io.observe(video);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
    };
  }, [synced]);

  return <video ref={ref} src={src} poster={still} aria-label={label} className="absolute inset-0 h-full w-full object-cover" preload="none" muted loop playsInline />;
}
