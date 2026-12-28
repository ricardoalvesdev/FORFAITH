"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/Cart";
import { CartLines } from "@/components/CartLines";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS, eur, shippingFor } from "@/lib/products";

const COUNTRIES = ["Portugal", "Spain", "France", "Germany", "Italy", "Netherlands", "Belgium", "Ireland", "Austria", "Poland"];

const field = "w-full border border-line bg-white px-3.5 py-3 text-sm outline-none transition focus:border-ink";

export default function CheckoutPage() {
  const { lines, ready, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState<string | null>(null);
  const shipping = shippingFor(subtotal);

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-6 pt-24 text-center">
        <p className="cap text-muted">Order {placed}</p>
        <h1 className="heading mt-4 text-2xl sm:text-3xl">Thank you</h1>
        <p className="mt-5 text-ink-2">Your order is confirmed. We will email you when it ships.</p>
        <p className="verse mt-8 text-lg">“The Lord bless thee, and keep thee.”</p>
        <p className="cap mt-2 text-muted">Numbers 6:24</p>
        <Link href="/shop" className="btn mt-10">Continue shopping</Link>
      </div>
    );
  }

  if (ready && lines.length === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6">
        <div className="text-center">
          <h1 className="heading text-2xl">Your cart is empty</h1>
          <p className="mt-4 text-ink-2">Start with something new from this season.</p>
          <Link href="/shop" className="btn mt-8">Shop the collection</Link>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {PRODUCTS.filter((p) => p.isNew && !p.comingSoon).slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1200px] gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPlaced(`FF-${Math.floor(10000 + Math.random() * 90000)}`);
          clear();
          window.scrollTo(0, 0);
        }}
        className="space-y-10"
      >
        <h1 className="heading text-xl">Checkout</h1>
        <fieldset className="space-y-3">
          <legend className="cap mb-3">Contact</legend>
          <input type="email" required placeholder="Email" autoComplete="email" className={field} />
        </fieldset>
        <fieldset className="space-y-3">
          <legend className="cap mb-3">Delivery</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="First name" autoComplete="given-name" className={field} />
            <input required placeholder="Last name" autoComplete="family-name" className={field} />
          </div>
          <input required placeholder="Address" autoComplete="address-line1" className={field} />
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1.2fr]">
            <input required placeholder="Postcode" autoComplete="postal-code" className={field} />
            <input required placeholder="City" autoComplete="address-level2" className={field} />
            <select required defaultValue="Portugal" autoComplete="country-name" className={field}>
              {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </fieldset>
        <fieldset>
          <legend className="cap mb-3">Payment</legend>
          <p className="border border-dashed border-line p-4 text-sm text-muted">Draft store: no payment is taken. Placing the order only shows the confirmation screen.</p>
        </fieldset>
        <button className="btn w-full" disabled={!ready}>Place order · {eur(subtotal + shipping)}</button>
      </form>

      <aside className="h-fit bg-paper-2 p-6 lg:sticky lg:top-20">
        <p className="cap">Order summary</p>
        <CartLines editable={false} />
        <div className="space-y-2 border-t border-line pt-5">
          <div className="cap flex justify-between"><span className="text-muted">Subtotal</span><span>{eur(subtotal)}</span></div>
          <div className="cap flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? "Free express" : eur(shipping)}</span></div>
          <div className="cap flex justify-between pt-2 text-sm"><span>Total</span><span>{eur(subtotal + shipping)}</span></div>
          <p className="text-xs text-muted">Prices include VAT.</p>
        </div>
      </aside>
    </div>
  );
}
