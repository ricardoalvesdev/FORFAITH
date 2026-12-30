import { FREE_SHIPPING_FROM, eur } from "@/lib/products";

/** How close the order is to free express shipping. */
export function ShippingBar({ subtotal, className = "" }: { subtotal: number; className?: string }) {
  const left = FREE_SHIPPING_FROM - subtotal;
  const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_FROM) * 100));
  return (
    <div className={className}>
      <p className="cap text-ink-2" aria-live="polite">
        {left > 0 ? <><span className="text-ink">{eur(left)}</span> away from free express shipping</> : <span className="text-ink">You have free express shipping</span>}
      </p>
      <div role="progressbar" aria-label="Progress to free express shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-black/10">
        <div className={`h-full rounded-full transition-[width,background-color] duration-700 ease-out ${left > 0 ? "bg-ink" : "bg-gold"}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
