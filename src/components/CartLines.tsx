"use client";

import Image from "next/image";
import Link from "next/link";
import { bySlug, eur } from "@/lib/products";
import { useCart } from "./Cart";

/** The list of items in the cart, shared by the drawer and checkout. */
export function CartLines({ editable = true, onNavigate }: { editable?: boolean; onNavigate?: () => void }) {
  const { lines, setQty, remove } = useCart();

  return (
    <ul className="divide-y divide-line">
      {lines.map((l, i) => {
        const p = bySlug(l.slug);
        if (!p) return null;
        return (
          <li key={`${l.slug}-${l.size}`} className="flex gap-4 py-5">
            <Link href={`/p/${p.slug}`} onClick={onNavigate} className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-paper-2">
              <Image src={p.images[0]} alt={p.title} fill sizes="80px" className="object-cover" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <Link href={`/p/${p.slug}`} onClick={onNavigate} className="cap leading-snug">{p.title}</Link>
                <p className="cap shrink-0">{eur(p.price * l.qty)}</p>
              </div>
              <p className="cap mt-1 text-muted">{p.colour} · {l.size}</p>
              {editable ? (
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center border border-line">
                    <button type="button" onClick={() => setQty(i, l.qty - 1)} className="h-8 w-8 text-muted hover:text-ink" aria-label="Fewer">−</button>
                    <span className="w-6 text-center text-xs tabular-nums">{l.qty}</span>
                    <button type="button" onClick={() => setQty(i, l.qty + 1)} className="h-8 w-8 text-muted hover:text-ink" aria-label="More">+</button>
                  </div>
                  <button type="button" onClick={() => remove(i)} className="cap link-u text-muted hover:text-ink">Remove</button>
                </div>
              ) : (
                <p className="cap mt-1 text-muted">Qty {l.qty}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
