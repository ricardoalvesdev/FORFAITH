import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { BuyBox } from "@/components/BuyBox";
import { ProductCard } from "@/components/ProductCard";
import { SpinVideo } from "@/components/SpinVideo";
import { PRODUCTS, bySlug, colourways } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: `${p.title}, ${p.colour}`, description: p.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/p/[slug]">) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const colours = colourways(p);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.family !== p.family).concat(PRODUCTS.filter((x) => x.category !== p.category && x.isNew)).slice(0, 4);

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-4 pt-4 sm:px-6">
        <p className="cap text-muted"><Link href="/" className="hover:text-ink">Home</Link> / <Link href={`/shop?c=${p.category}`} className="hover:text-ink">{p.category}</Link> / <span className="text-ink">{p.title}</span></p>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 pt-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        {/* Gallery: swipe on phones, a grid on larger screens */}
        <div className={`no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 sm:mx-0 sm:grid sm:gap-2 sm:overflow-visible sm:px-0 ${p.images.length > 2 ? "sm:grid-cols-2" : "sm:grid-cols-1 lg:mx-auto lg:w-full lg:max-w-[760px]"}`}>
          {p.images.map((src, i) => (
            <Fragment key={src}>
            <div className={`relative aspect-[4/5] w-[88%] shrink-0 snap-start overflow-hidden bg-paper-2 sm:w-auto ${i === 0 && p.images.length % 2 === 1 ? "sm:col-span-2 sm:aspect-[8/7]" : ""}`}>
              <Image src={src} alt={i === 0 ? `${p.title}, ${p.colour}` : ""} fill priority={i === 0} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 88vw" style={i === 0 && p.zoom ? { scale: p.zoom } : undefined} className={i === 0 && p.images.length % 2 === 1 ? "object-contain" : "object-cover"} />
            </div>
            {i === 0 && p.spin && (
              <div className="relative aspect-[4/5] w-[88%] shrink-0 snap-start overflow-hidden bg-paper-2 sm:w-auto">
                <SpinVideo src={p.spin.src} still={p.spin.still} label={`${p.title}, ${p.colour}, turning all the way round`} />
              </div>
            )}
            </Fragment>
          ))}
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start lg:pb-10">
          <BuyBox p={p} colours={colours} />

          <ul className="mt-6 grid grid-cols-3 gap-2 text-center">
            {[
              ["Free express", "over €150"],
              ["14-day", "returns"],
              ["Made in", "Portugal"],
            ].map(([a, b]) => (
              <li key={a} className="rounded-[4px] bg-paper-2 px-2 py-3">
                <p className="cap text-[0.62rem]">{a}</p>
                <p className="cap mt-0.5 text-[0.62rem] text-muted">{b}</p>
              </li>
            ))}
          </ul>

          <figure className="mt-10 border-y border-line py-7">
            <p className="cap text-muted">The verse</p>
            <blockquote className="verse mt-3 text-xl leading-snug">“{p.verse.text}”</blockquote>
            <figcaption className="cap mt-3">{p.verse.ref}</figcaption>
          </figure>

          <p className="mt-7 leading-relaxed text-ink-2">{p.description}</p>

          <details className="group mt-7 border-t border-line" open>
            <summary className="cap flex cursor-pointer list-none items-center justify-between py-4">Details <span className="transition group-open:rotate-45">+</span></summary>
            <ul className="space-y-1.5 pb-5 text-ink-2">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </details>
          <details className="group border-y border-line">
            <summary className="cap flex cursor-pointer list-none items-center justify-between py-4">Shipping &amp; returns <span className="transition group-open:rotate-45">+</span></summary>
            <div className="space-y-2 pb-5 text-ink-2">
              <p>Standard shipping €5. Free express shipping on orders over €150. Orders placed before 14:00 CET ship the same day.</p>
              <p>Returns accepted within 14 days of delivery, unworn and in the original packaging.</p>
            </div>
          </details>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6">
        <h2 className="cap mb-6">You may also like</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {related.map((x) => <ProductCard key={x.slug} p={x} />)}
        </div>
      </section>
    </>
  );
}
