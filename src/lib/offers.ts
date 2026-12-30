import { PRODUCTS, type Product } from "./products";

/** Drafts show on the preview only: they promise things (saved addresses, points) that nothing stands behind yet. */
const DRAFT = process.env.NODE_ENV !== "production";

/** One switch per idea, so each can go live (or not) on its own. */
export const FEATURES = {
  upsell: true,
  welcomePopup: DRAFT,
  rewards: DRAFT,
  packaging: false,
  music: true,
};

/** Discount codes and the percentage each takes off. */
const CODES: Record<string, number> = { WELCOME10: 10, BACK10: 10 };
export const WELCOME = { code: "WELCOME10", percent: 10 };

export const normaliseCode = (code: string) => code.trim().toUpperCase();
export const percentFor = (code: string | null) => (code && Object.hasOwn(CODES, code) ? CODES[code] : 0);
/** Cents taken off a subtotal. */
export const discountFor = (subtotal: number, code: string | null) => Math.round((subtotal * percentFor(code)) / 100);

export const REWARDS = { perEuro: 1, join: 50, friend: 100, step: 100, stepValue: 500 };
/** Points earned on an amount in cents: whole euros only. */
export const pointsFor = (cents: number) => Math.floor(cents / 100) * REWARDS.perEuro;

/** Small pieces to suggest next to an order: one of each kind the cart does not hold yet, then other colours. */
export function suggestions(inCart: string[], max: number): Product[] {
  const families = new Set(PRODUCTS.filter((p) => inCart.includes(p.slug)).map((p) => p.family));
  const free = PRODUCTS.filter((p) => p.category === "accessories" && !p.comingSoon && !inCart.includes(p.slug));
  const seen = new Set<string>();
  const first = free.filter((p) => !families.has(p.family) && !seen.has(p.family) && seen.add(p.family));
  return [...first, ...free.filter((p) => !first.includes(p))].slice(0, max);
}
