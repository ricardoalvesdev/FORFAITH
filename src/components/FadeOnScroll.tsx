"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fades its content out over the first stretch of scrolling, so it is gone before it reaches the pinned logo. */
export function FadeOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.14)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
