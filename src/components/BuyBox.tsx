"use client";

import Link from "next/link";
import { useState } from "react";
import { eur, pageHeading, type Product } from "@/lib/products";
import { useCart } from "./Cart";
import { DeliveryDates } from "./DeliveryDates";
import { Newsletter } from "./Newsletter";

export function BuyBox({ p, colours }: { p: Product; colours: Product[] }) {
  const { add } = useCart();
  const { name, kind } = pageHeading(p);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [nudge, setNudge] = useState(false);

  return (
    <div>
      <p className="text-[15px] text-muted">{p.isNew ? "New Season" : "For Faith"}</p>
      <h1 className="mt-0.5 text-xl font-semibold leading-snug">{name}</h1>
      <p className="text-base leading-snug text-muted">{kind}</p>
      {/* The verse is what sets each piece apart, so it sits right under the name. */}
      <figure className="mt-5">
        <blockquote className="verse text-balance text-lg leading-snug">“{p.verse.text}”</blockquote>
        <figcaption className="mt-1.5 text-sm text-muted">{p.verse.ref}</figcaption>
      </figure>
      <p className="mt-5 flex items-baseline gap-2"><span className="text-xl">{eur(p.price)}</span><span className="text-[13px] text-muted">(taxes included)</span></p>

      <div className="mt-5 flex min-h-7 items-center justify-between gap-4">
        <p className="text-[15px] text-muted">Colour: <span className="text-ink">{p.colour}</span></p>
        {colours.length > 1 && (
          <div className="flex gap-2">
            {colours.map((c) => (
              <Link
                key={c.slug}
                href={`/p/${c.slug}`}
                scroll={false}
                aria-label={c.colour}
                title={c.colour}
                className={`h-7 w-7 rounded-full border p-[3px] ${c.slug === p.slug ? "border-ink" : "border-transparent hover:border-line"}`}
              >
                <span className="block h-full w-full rounded-full border border-black/10" style={{ background: c.swatch }} />
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className={`text-[15px] ${nudge && !size ? "text-[#b3261e]" : "text-muted"}`}>{nudge && !size ? `Choose a ${p.sizeLabel === "Size" ? "size" : p.sizeLabel.toLowerCase()}` : p.sizeLabel}</p>
        <Link href="/help#sizing" className="link-u text-sm text-muted hover:text-ink">Size guide</Link>
      </div>
      <div className={`mt-2.5 grid gap-1.5 ${p.sizes.length <= 3 ? "grid-cols-3" : "grid-cols-6"}`} role="radiogroup" aria-label={p.sizeLabel}>
        {p.sizes.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={size === s}
            onClick={() => setSize(s)}
            className={`h-11 rounded-[4px] border transition ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {p.comingSoon ? (
        <div className="mt-4 rounded-[4px] border border-line p-5">
          <p className="cap">Coming soon</p>
          <p className="mt-2 text-ink-2">This piece is being made now. Leave your email and we will write to you the day it is ready.</p>
          <div className="mt-4"><Newsletter cta="Notify me" /></div>
        </div>
      ) : (
        <>
        <button
          type="button"
          onClick={() => {
            if (!size) return setNudge(true);
            add({ slug: p.slug, size, qty: 1 });
          }}
          className="btn mt-4 !h-[52px] w-full !text-base !font-medium !normal-case !tracking-normal"
        >
          Add to cart
        </button>
        <DeliveryDates />
        <p className="mt-6 flex items-center gap-3 rounded-[4px] bg-paper-2 px-5 py-4 text-[15px]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden className="shrink-0"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5M16 5.25l-8 4.5" /></svg>
          <span>Free express shipping <span className="mx-1 text-muted" aria-hidden>|</span> Orders over €150</span>
        </p>
        </>
      )}
    </div>
  );
}
