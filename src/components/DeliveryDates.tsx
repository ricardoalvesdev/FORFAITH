"use client";

import { useSyncExternalStore } from "react";
import { deliveryWindow } from "@/lib/delivery";

const never = () => () => {};

/** The dates depend on today, so they are worked out in the visitor's browser and not when the site is built. */
export function DeliveryDates() {
  const dates = useSyncExternalStore(never, () => deliveryWindow(new Date()), () => "");
  return (
    <div className="mt-6 text-[15px] leading-relaxed">
      <p className="font-semibold">Estimated delivery</p>
      <p className="text-ink-2/80">{dates || "\u00a0"}</p>
    </div>
  );
}
