"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FEATURES, pointsFor } from "@/lib/offers";
import { eur } from "@/lib/products";
import { useCart } from "./Cart";
import { CartLines } from "./CartLines";
import { ShippingBar } from "./ShippingBar";
import { Upsell } from "./Upsell";

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, code, discount } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <div className={`fixed inset-0 z-[60] overflow-hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-label="Cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          <p className="cap">Cart</p>
          <button type="button" onClick={() => setOpen(false)} className="text-xl leading-none" aria-label="Close cart">×</button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="cap text-muted">Your cart is empty.</p>
            <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-line">Shop the collection</Link>
          </div>
        ) : (
          <>
            <ShippingBar subtotal={subtotal} className="border-b border-line bg-paper-2 px-6 py-4" />
            <div className="flex-1 overflow-y-auto px-6">
              <CartLines onNavigate={() => setOpen(false)} />
              {FEATURES.upsell && <Upsell title="Goes well with" max={2} onNavigate={() => setOpen(false)} className="border-t border-line pb-4 pt-5" />}
            </div>
            <div className="border-t border-line p-6">
              <div className="cap flex justify-between"><span>Subtotal</span><span>{eur(subtotal)}</span></div>
              {code && <div className="cap mt-1.5 flex justify-between text-gold"><span>{code}</span><span>−{eur(discount)}</span></div>}
              <p className="mt-1 text-xs text-muted">Shipping calculated at checkout.{FEATURES.rewards && ` You earn ${pointsFor(subtotal - discount)} points.`}</p>
              <Link href="/checkout" onClick={() => setOpen(false)} className="btn mt-5 w-full">Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
