"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { bySlug } from "@/lib/products";

export type CartLine = { slug: string; size: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Adds a line and opens the cart drawer. */
  add: (line: CartLine) => void;
  setQty: (index: number, qty: number) => void;
  remove: (index: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "forfaith_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // Drop lines for products that no longer exist or are not on sale.
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once on mount
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => { const p = bySlug(l.slug); return p && !p.comingSoon && p.sizes.includes(l.size); }));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === line.slug && l.size === line.size);
      if (i === -1) return [...prev, line];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(10, next[i].qty + line.qty) };
      return next;
    });
    setOpen(true);
  }, []);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      ready,
      open,
      setOpen,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + (bySlug(l.slug)?.price ?? 0) * l.qty, 0),
      add,
      setQty: (index, qty) => setLines((prev) => prev.map((l, i) => (i === index ? { ...l, qty: Math.max(1, Math.min(10, qty)) } : l))),
      remove: (index) => setLines((prev) => prev.filter((_, i) => i !== index)),
      clear: () => setLines([]),
    }),
    [lines, ready, open, add],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
