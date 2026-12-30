"use client";

import { useState } from "react";

/**
 * Mailing-list sign-up. Draft: nothing is sent anywhere yet.
 * "line" is the underlined field used on light pages; "box" is the white field and
 * button used in the dark footer; on phones that one becomes a single underlined field too.
 * Its text is 16px there: iPhones zoom the page into anything smaller.
 */
export function Newsletter({ dark = false, cta = "Sign up", variant = "line" }: { dark?: boolean; cta?: string; variant?: "line" | "box" }) {
  const [done, setDone] = useState(false);
  if (done) return <p role="status" className={`text-sm ${dark || variant === "box" ? "text-white/60" : "text-ink-2"}`}>Thank you. You are on the list.</p>;

  if (variant === "box") {
    return (
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex w-full max-w-sm gap-2 max-md:max-w-none max-md:border-b max-md:border-white/40 max-md:focus-within:border-white">
        <label htmlFor="nl-email" className="sr-only">Email</label>
        <input
          id="nl-email"
          type="email"
          required
          placeholder="you@example.com"
          className="h-11 w-full min-w-0 rounded-lg border border-[#dcdcdc] bg-white px-3.5 text-[0.9rem] text-ink outline-none placeholder:text-[#a3a3a3] focus:border-white focus:ring-[3px] focus:ring-white/20 max-md:h-12 max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:px-0 max-md:text-base max-md:text-white max-md:placeholder:text-white/45 max-md:focus:ring-0"
        />
        <button className="h-11 shrink-0 rounded-lg border border-white bg-white px-5 text-[0.9rem] font-medium text-ink transition-colors hover:border-paper-2 hover:bg-paper-2 max-md:h-12 max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:pl-4 max-md:pr-0 max-md:text-[15px] max-md:text-white">
          {cta}
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className={`flex border-b ${dark ? "border-white/40" : "border-ink"}`}
    >
      <input type="email" required placeholder="Email address" aria-label="Email address" className={`min-w-0 flex-1 bg-transparent py-3 text-sm outline-none ${dark ? "placeholder:text-white/45" : "placeholder:text-muted"}`} />
      <button className="cap px-1">{cta} →</button>
    </form>
  );
}
