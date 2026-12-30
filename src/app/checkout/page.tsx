"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/Cart";
import { CartLines } from "@/components/CartLines";
import { ProductCard } from "@/components/ProductCard";
import { ShippingBar } from "@/components/ShippingBar";
import { Upsell } from "@/components/Upsell";
import { FEATURES, pointsFor } from "@/lib/offers";
import { PRODUCTS, eur, shippingFor } from "@/lib/products";

const COUNTRIES = ["Portugal", "Spain", "France", "Germany", "Italy", "Netherlands", "Belgium", "Ireland", "Austria", "Poland"];

const field = "w-full border border-line bg-white px-3.5 py-3 text-sm outline-none transition focus:border-ink";

function DiscountCode() {
  const { code, applyCode, removeCode } = useCart();
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  if (code) {
    return (
      <p className="cap flex items-center justify-between rounded-[4px] border border-line bg-white px-3.5 py-3">
        <span>Code {code} applied</span>
        <button type="button" onClick={removeCode} className="link-u text-muted hover:text-ink">Remove</button>
      </p>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setWrong(!applyCode(value)); }}>
      <div className="flex gap-2">
        <input value={value} onChange={(e) => { setValue(e.target.value); setWrong(false); }} required placeholder="Discount code" aria-label="Discount code" aria-invalid={wrong} autoCapitalize="characters" autoComplete="off" className={`${field} min-w-0`} />
        <button className="btn btn-line shrink-0 !px-5">Apply</button>
      </div>
      {wrong && <p role="alert" className="mt-2 text-xs text-[#b3261e]">We do not know that code. Check the spelling and try again.</p>}
    </form>
  );
}

export default function CheckoutPage() {
  const { lines, ready, subtotal, code, discount, clear } = useCart();
  const [placed, setPlaced] = useState<string | null>(null);
  // Free shipping counts what is in the cart, so a discount never takes it away.
  const shipping = shippingFor(subtotal);
  const total = subtotal - discount + shipping;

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
        <div className="swipe-row no-scrollbar -mx-4 mt-20 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-10 lg:grid-cols-4">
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
          {FEATURES.welcomePopup && (
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-2">
              <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-black" />
              Email me new pieces, and a reminder if I leave something in my cart. Unsubscribe any time.
            </label>
          )}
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
        {FEATURES.upsell && <Upsell title="Add to your order" max={3} className="rounded-[4px] border border-line px-5 pb-2 pt-5" />}
        <fieldset>
          <legend className="cap mb-3">Payment</legend>
          <p className="border border-dashed border-line p-4 text-sm text-muted">Draft store: no payment is taken. Placing the order only shows the confirmation screen.</p>
        </fieldset>
        <button className="btn w-full" disabled={!ready}>Place order · {eur(total)}</button>
      </form>

      <aside className="h-fit bg-paper-2 p-6 lg:sticky lg:top-20">
        <p className="cap">Order summary</p>
        <ShippingBar subtotal={subtotal} className="mt-4" />
        <CartLines editable={false} />
        {FEATURES.welcomePopup && <div className="border-t border-line py-5"><DiscountCode /></div>}
        <div className="space-y-2 border-t border-line pt-5">
          <div className="cap flex justify-between"><span className="text-muted">Subtotal</span><span>{eur(subtotal)}</span></div>
          {code && <div className="cap flex justify-between text-gold"><span>{code}</span><span>−{eur(discount)}</span></div>}
          <div className="cap flex justify-between"><span className="text-muted">Shipping</span><span>{shipping === 0 ? "Free express" : eur(shipping)}</span></div>
          <div className="cap flex justify-between pt-2 text-sm"><span>Total</span><span>{eur(total)}</span></div>
          <p className="text-xs text-muted">Prices include VAT.{FEATURES.rewards && ` You earn ${pointsFor(subtotal - discount)} points with this order.`}</p>
        </div>
      </aside>
    </div>
  );
}
