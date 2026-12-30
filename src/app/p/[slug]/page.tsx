import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/BuyBox";
import { Gallery } from "@/components/Gallery";
import { ProductCard } from "@/components/ProductCard";
import { FEATURES } from "@/lib/offers";
import { CATEGORIES, PRODUCTS, bySlug, colourways } from "@/lib/products";

const MADE_IN = "Made in Portugal";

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
  // Fabric first, then fit, and where it is made last.
  const facts = [...(p.fabric ?? []), ...p.details.filter((d) => d !== MADE_IN), ...(p.madeInPortugal === false ? [] : [MADE_IN])];
  const related = PRODUCTS.filter((x) => x.category === p.category && x.family !== p.family).concat(PRODUCTS.filter((x) => x.category !== p.category && x.isNew)).slice(0, 4);

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-4 pt-4 sm:px-6">
        <p className="text-[13px] text-muted"><Link href="/" className="hover:text-ink">Home</Link> / <Link href={`/shop?c=${p.category}`} className="hover:text-ink">{CATEGORIES.find((c) => c.id === p.category)?.label}</Link> / <span className="text-ink">{p.title}</span></p>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 pt-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <Gallery images={p.images} name={`${p.title}, ${p.colour}`} zoom={p.zoom} />

        <div className="lg:sticky lg:top-20 lg:self-start lg:pb-10">
          <BuyBox p={p} colours={colours} />

          <details className="group mt-6 border-t border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold">Material &amp; details <span className="transition group-open:rotate-45">+</span></summary>
            <div className="space-y-2 pb-5 leading-relaxed text-ink-2">
              <p>{p.description}</p>
              <p>{facts.join(" · ")}</p>
            </div>
          </details>
          {FEATURES.packaging && (
            <details className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold">Packaging <span className="transition group-open:rotate-45">+</span></summary>
              <div className="flex gap-4 pb-5 text-ink-2">
                <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-paper-2"><Image src="/images/growth/studio-open-box.jpg" alt="Open black For Faith box with tissue paper and a verse card" fill sizes="96px" className="object-cover" /></div>
                <p className="leading-relaxed">Folded in tissue, in a black box, with a card printed with the verse this piece carries. <Link href="/house#packaging" className="link-u text-ink">See how it arrives</Link></p>
              </div>
            </details>
          )}
          <details className="group border-y border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold">Shipping &amp; returns <span className="transition group-open:rotate-45">+</span></summary>
            <div className="space-y-2 pb-5 text-ink-2">
              <p>Standard shipping €5. Free express shipping on orders over €150. Orders placed before 14:00 CET ship the same day.</p>
              <p>Returns accepted within 14 days of delivery, unworn and in the original packaging.</p>
            </div>
          </details>
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6">
        <h2 className="cap mb-6">You may also like</h2>
        <div className="swipe-row no-scrollbar -mx-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-10 lg:grid-cols-4">
          {related.map((x) => <ProductCard key={x.slug} p={x} />)}
        </div>
      </section>
    </>
  );
}
