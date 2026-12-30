"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FEATURES } from "@/lib/offers";
import { useCart } from "./Cart";

/** The clothes come first; the pages about us sit under a line. */
const CLOTHES: [string, string][] = [
  ["/shop", "Shop all"],
  ["/shop?c=tees", "T-shirts"],
  ["/shop?c=hoodies", "Hoodies"],
  ["/shop?c=accessories", "Accessories"],
];
const PAGES: [string, string][] = [
  ["/house", "The House"],
  ["/ambassador", "For Faith Ambassador"],
  ["/sustainability", "Sustainability"],
  ...(FEATURES.rewards ? [["/rewards", "Rewards"] as [string, string]] : []),
  ["/help", "Help"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, ready, setOpen: openCart } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Pages with a full-bleed photo on top start with a see-through header.
  const overHero = pathname === "/";
  const overlay = overHero && !scrolled && !menu;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after navigating
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <div className="cap relative z-50 bg-ink py-2 text-center text-[0.65rem] text-white/85">
        Free express shipping over €150 · Made in Portugal
      </div>
      <header
        className={`${overHero ? "fixed inset-x-0 top-[30px]" : "sticky top-0"} z-40 border-b transition-[background-color,border-color,color,top,backdrop-filter] duration-500 ${
          overlay
            ? "border-transparent bg-transparent text-white"
            : // Frosted glass once it drops down: the page shows through, softly blurred.
              "border-black/[0.06] bg-white/65 text-ink backdrop-blur-xl backdrop-saturate-150 supports-[not(backdrop-filter:blur(1px))]:bg-white max-md:bg-white max-md:backdrop-filter-none"
        } ${overHero && scrolled ? "!top-0" : ""} ${
          // iPhone Safari shows the page behind its floating address bar, above this one: carry the white up there too.
          scrolled ? "max-md:before:absolute max-md:before:inset-x-0 max-md:before:bottom-full max-md:before:h-40 max-md:before:bg-white" : ""
        }`}
      >
        <div className="mx-auto grid h-14 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => setMenu((v) => !v)} aria-label="Menu" aria-expanded={menu} className="-ml-1 p-1">
              <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden><path d={menu ? "M3 1l12 10M15 1 3 11" : "M0 1h18M0 6h18M0 11h18"} stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
          </div>
          <Link href="/" className="wordmark text-[15px] min-[900px]:text-[18px]" aria-label="For Faith home">For Faith</Link>
          <div className="flex items-center justify-end gap-5">
            <button type="button" onClick={() => openCart(true)} className="cap flex items-center gap-1.5" aria-label={`Open cart${ready && count ? `, ${count} items` : ""}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span className="tabular-nums">{ready ? count : 0}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu drawer */}
      <div className={`fixed inset-0 z-[55] overflow-hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div onClick={() => setMenu(false)} className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${menu ? "opacity-100" : "opacity-0"}`} />
        <nav aria-label="Main" className={`absolute left-0 top-0 flex h-full w-full max-w-[380px] flex-col overflow-y-auto bg-white px-6 pb-8 pt-5 transition-transform duration-300 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <span className="wordmark !pl-0 text-sm">For Faith</span>
            <button type="button" onClick={() => setMenu(false)} className="text-xl leading-none" aria-label="Close menu">×</button>
          </div>
          <ul className="mt-10 space-y-1">
            {CLOTHES.map(([href, label]) => (
              <li key={href}><Link href={href} onClick={() => setMenu(false)} className="heading block py-2 text-lg hover:text-muted">{label}</Link></li>
            ))}
          </ul>
          <ul className="mb-8 mt-7 border-t border-line pt-7">
            {PAGES.map(([href, label]) => (
              <li key={href}><Link href={href} onClick={() => setMenu(false)} className="block py-2 text-base text-ink-2 hover:text-muted">{label}</Link></li>
            ))}
          </ul>
          <p className="verse mt-auto text-sm text-muted">“Thy word is a lamp unto my feet.” Psalm 119:105</p>
        </nav>
      </div>
    </>
  );
}
