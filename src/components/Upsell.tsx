"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { suggestions } from "@/lib/offers";
import { eur, type Product } from "@/lib/products";
import { useCart } from "./Cart";

function Row({ p, onNavigate }: { p: Product; onNavigate?: () => void }) {
  const { add } = useCart();
  const [size, setSize] = useState(p.sizes[0]);
  return (
    <li className="flex items-center gap-3 py-3">
      <Link href={`/p/${p.slug}`} onClick={onNavigate} className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden bg-paper-2">
        <Image src={p.images[0]} alt={`${p.title}, ${p.colour}`} fill sizes="56px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="cap leading-snug">{p.title}</p>
        <p className="cap mt-0.5 text-muted">{p.colour} · {eur(p.price)}</p>
        {p.sizes.length > 1 && (
          <select value={size} onChange={(e) => setSize(e.target.value)} aria-label={`${p.title} size`} className="mt-1.5 h-8 rounded-[4px] border border-line bg-white px-1.5 text-base sm:text-xs">
            {p.sizes.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>
      <button type="button" onClick={() => add({ slug: p.slug, size, qty: 1 }, { quiet: true })} aria-label={`Add ${p.title}, ${p.colour}`} className="cap h-10 shrink-0 rounded-[4px] border border-ink px-4 transition-colors hover:bg-ink hover:text-white">Add</button>
    </li>
  );
}

/** Caps and socks offered beside an order, added in one tap. */
export function Upsell({ title, max, className = "", onNavigate }: { title: string; max: number; className?: string; onNavigate?: () => void }) {
  const { lines } = useCart();
  const items = suggestions(lines.map((l) => l.slug), max);
  if (items.length === 0) return null;
  return (
    <section className={className} aria-label={title}>
      <h2 className="cap">{title}</h2>
      <ul className="mt-1 divide-y divide-line">
        {items.map((p) => <Row key={p.slug} p={p} onNavigate={onNavigate} />)}
      </ul>
    </section>
  );
}
