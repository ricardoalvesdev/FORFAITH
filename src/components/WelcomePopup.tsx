"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WELCOME } from "@/lib/offers";
import { useCart } from "./Cart";

const KEY = "forfaith_welcome_v1";
/** How long to wait before asking, and how long a "no" lasts. */
const DELAY_MS = 12_000;
const QUIET_DAYS = 30;

const quiet = () => {
  try {
    return Number(localStorage.getItem(KEY) ?? 0) > Date.now();
  } catch {
    return false;
  }
};

/**
 * First-order discount in exchange for an email. Shown once, never over the cart or at checkout.
 * Draft: the address is not sent or stored anywhere yet. Add ?welcome to any address to see it again.
 */
export function WelcomePopup() {
  const pathname = usePathname();
  const { open: cartOpen, code, applyCode } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const [due, setDue] = useState<"no" | "timed" | "asked">("no");
  const [done, setDone] = useState(false);
  const blocked = cartOpen || pathname === "/checkout" || pathname.startsWith("/drafts");

  useEffect(() => {
    const forced = new URLSearchParams(location.search).has("welcome");
    if (!forced && quiet()) return;
    const timer = setTimeout(() => setDue(forced ? "asked" : "timed"), forced ? 300 : DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (due === "no" || blocked || done || dialog.current?.open) return;
    // Someone who already has a code does not need the offer.
    if (due === "timed" && code) return;
    dialog.current?.showModal();
    // Counts as asked from the moment it appears, even if the page is left without closing it.
    try {
      localStorage.setItem(KEY, String(Date.now() + QUIET_DAYS * 86_400_000));
    } catch {}
  }, [due, blocked, done, code]);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      onClose={() => setDue("no")}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="welcome-title"
      className="m-auto w-[calc(100%-2rem)] max-w-[820px] overflow-hidden rounded-[4px] bg-white p-0 text-ink backdrop:bg-black/45"
    >
      <div className="relative grid md:grid-cols-2">
        <div className="relative h-44 bg-paper-2 md:h-[520px]">
          <Image src="/images/shirtH/black-v2-profile-hands.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_9%] md:hidden" />
          <Image src="/images/shirtH/black-v2-portrait.jpg" alt="" fill sizes="410px" className="hidden object-cover md:block" />
        </div>
        <div className="flex flex-col justify-center px-6 pb-7 pt-6 text-center md:px-10">
          {done ? (
            <div role="status">
              <p className="cap text-muted">Your code</p>
              <p className="heading mt-3 text-3xl">{WELCOME.code}</p>
              <p className="mt-4 leading-relaxed text-ink-2">It is already in your cart. The {WELCOME.percent}% comes off at checkout.</p>
              <button type="button" onClick={close} className="btn mt-7 w-full">Start shopping</button>
            </div>
          ) : (
            <>
              <p className="cap text-muted">Welcome to For Faith</p>
              <h2 id="welcome-title" className="heading mt-3 text-2xl md:text-3xl">{WELCOME.percent}% off your first order</h2>
              <p className="mt-4 leading-relaxed text-ink-2">Join the list for new pieces and a verse every week.</p>
              <form onSubmit={(e) => { e.preventDefault(); applyCode(WELCOME.code); setDone(true); }} className="mt-6 space-y-2.5">
                <input type="email" required placeholder="Email address" aria-label="Email address" autoComplete="email" className="h-12 w-full rounded-[4px] border border-line px-3.5 text-base outline-none focus:border-ink" />
                <button className="btn w-full">Get my {WELCOME.percent}%</button>
              </form>
              <button type="button" onClick={close} className="cap link-u mx-auto mt-5 text-muted hover:text-ink">No thank you</button>
              <p className="mt-5 text-xs leading-relaxed text-muted">By joining you agree to receive our emails. Unsubscribe any time.</p>
            </>
          )}
        </div>
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-xl leading-none">×</button>
      </div>
    </dialog>
  );
}
