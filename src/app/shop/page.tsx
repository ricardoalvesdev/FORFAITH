import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";

export const metadata: Metadata = { title: "Shop" };

const BANNERS: Record<string, { src: string; line: string; pos?: string }> = {
  all: { src: "/images/collection_cover.webp", line: "Everything we make. Produced in limited runs." },
  tees: { src: "/images/collection_cover.webp", line: "Heavyweight cotton, printed and finished in Portugal." },
  hoodies: { src: "/images/editorial/hoodies-forfaith-real.jpg", line: "Brushed fleece, cut boxy, made to be lived in.", pos: "center 28%" },
  accessories: { src: "/images/accessories_cover.jpg", line: "The finishing pieces." },
};

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const { c } = await searchParams;
  const cat = CATEGORIES.find((x) => x.id === c);
  const items = cat ? PRODUCTS.filter((p) => p.category === (cat.id as Category)) : PRODUCTS;
  const banner = BANNERS[cat?.id ?? "all"] ?? BANNERS.all;

  return (
    <>
      <section className="relative h-[42vh] min-h-[280px] overflow-hidden bg-ink text-white">
        <Image src={banner.src} alt="" fill priority sizes="100vw" style={{ objectPosition: banner.pos }} className="object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end gap-3 px-4 pb-10 text-center">
          <h1 className="heading text-2xl sm:text-3xl">{cat ? cat.label : "Spring/Summer ’26"}</h1>
          <p className="cap text-white/85">{banner.line}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <nav aria-label="Categories" className="no-scrollbar -mx-4 flex gap-6 overflow-x-auto border-b border-line px-4 py-4 sm:mx-0 sm:px-0">
          <Link href="/shop" className={`cap shrink-0 ${!cat ? "link-u" : "text-muted hover:text-ink"}`}>All</Link>
          {CATEGORIES.map((x) => (
            <Link key={x.id} href={x.id === "jewellery" ? "/jewellery" : `/shop?c=${x.id}`} className={`cap shrink-0 ${cat?.id === x.id ? "link-u" : "text-muted hover:text-ink"}`}>{x.label}</Link>
          ))}
          <span className="cap ml-auto shrink-0 text-muted">{items.length} {items.length === 1 ? "product" : "products"}</span>
        </nav>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 pt-6 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </>
  );
}
