import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { FEATURES, REWARDS, pointsFor } from "@/lib/offers";
import { bySlug, eur } from "@/lib/products";

export const metadata: Metadata = { title: "Rewards", description: "Earn points on every For Faith order and spend them on the next." };

const EARN: [string, string][] = [
  [`${REWARDS.join} points`, "When you join"],
  [`${REWARDS.perEuro} point`, "For every €1 you spend"],
  [`${REWARDS.friend} points`, "When a friend places a first order"],
];
const STEPS: [string, string][] = [
  ["Join", "Leave your email. It is free, and there is no card to carry."],
  ["Earn", "Points are added once your order has arrived and the return time has passed."],
  ["Spend", `Every ${REWARDS.step} points take ${eur(REWARDS.stepValue)} off a later order.`],
];
const EXAMPLES = ["god-is-great-back-print-tee-black", "for-faith-zip-hoodie-grey", "faith-cap-beige"];

export default function RewardsPage() {
  if (!FEATURES.rewards) notFound();
  return (
    <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
      <section className="mx-auto max-w-3xl pb-20 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="cap text-muted">For Faith Rewards</p>
        <h1 className="heading mt-6 text-4xl sm:text-6xl">Something back</h1>
        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-ink-2">A small thank you for coming back. Earn points on every order and spend them on the next one.</p>
        <p className="cap mt-10 inline-block rounded-[4px] bg-paper-2 px-4 py-3">Opens soon</p>
      </section>

      <section className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line md:grid-cols-3" aria-label="Ways to earn">
        {EARN.map(([n, d]) => (
          <div key={d} className="bg-white px-6 py-10 text-center">
            <p className="heading text-2xl">{n}</p>
            <p className="mt-3 text-ink-2">{d}</p>
          </div>
        ))}
      </section>

      <Reveal as="section" className="grid gap-10 pt-24 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <div key={t} className="border-t border-ink pt-6">
            <h2 className="cap"><span className="text-gold">0{i + 1}</span> / {t}</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-2">{d}</p>
          </div>
        ))}
      </Reveal>

      <section className="mt-24 border-t border-line pt-12 md:grid md:grid-cols-3 md:gap-10">
        <h2 className="heading text-2xl">What you earn</h2>
        <div className="mt-6 md:col-span-2 md:mt-0">
          <ul className="divide-y divide-line border-y border-line">
            {EXAMPLES.map((slug) => {
              const p = bySlug(slug);
              return p && (
                <li key={slug}>
                  <Link href={`/p/${slug}`} className="cap flex justify-between gap-4 py-4 hover:text-muted"><span>{p.title}</span><span className="shrink-0">{pointsFor(p.price)} points</span></Link>
                </li>
              );
            })}
          </ul>
          <Link href="/shop" className="btn mt-10">Shop the collection</Link>
        </div>
      </section>
    </div>
  );
}
