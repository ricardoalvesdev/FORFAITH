"use client";

import Link from "next/link";
import { useState } from "react";
import { eur, type Product } from "@/lib/products";
import { useCart } from "./Cart";
import { Newsletter } from "./Newsletter";

export function BuyBox({ p, colours }: { p: Product; colours: Product[] }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [nudge, setNudge] = useState(false);

  return (
    <div>
      <h1 className="heading text-lg sm:text-xl">{p.title}</h1>
      <p className="cap mt-2">{eur(p.price)}</p>

      <p className="cap mt-8 text-muted">Colour: <span className="text-ink">{p.colour}</span></p>
      {colours.length > 1 && (
        <div className="mt-3 flex gap-2">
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

      <div className="mt-8 flex items-center justify-between">
        <p className={`cap ${nudge && !size ? "text-[#b3261e]" : "text-muted"}`}>{nudge && !size ? `Choose a ${p.sizeLabel === "Size" ? "size" : p.sizeLabel.toLowerCase()}` : p.sizeLabel}</p>
        <Link href={p.sizeLabel === "Chain length" ? "/jewellery#lengths" : "/help#sizing"} className="cap link-u text-muted">{p.sizeLabel === "Chain length" ? "Length guide" : "Size guide"}</Link>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6" role="radiogroup" aria-label={p.sizeLabel}>
        {p.sizes.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={size === s}
            onClick={() => setSize(s)}
            className={`cap h-11 rounded-[4px] border transition ${p.sizes.length <= 3 ? "sm:col-span-2" : ""} ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {p.comingSoon ? (
        <div className="mt-8 rounded-[4px] border border-line p-5">
          <p className="cap">Coming soon</p>
          <p className="mt-2 text-ink-2">This piece is being made now. Leave your email and we will write to you the day it is ready.</p>
          <div className="mt-4"><Newsletter cta="Notify me" /></div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (!size) return setNudge(true);
            add({ slug: p.slug, size, qty: 1 });
          }}
          className="btn mt-8 w-full"
        >
          Add to cart
        </button>
      )}
      <p className="cap mt-4 text-center text-muted">{p.comingSoon ? "Solid 14kt gold · Hallmarked in Portugal" : "In stock · Ships within 1–2 working days"}</p>
    </div>
  );
}
