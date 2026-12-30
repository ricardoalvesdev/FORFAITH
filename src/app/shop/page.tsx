import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";

export const metadata: Metadata = { title: "Shop" };

const BANNERS: Record<string, { src: string; line: string; pos?: string; /** Extra classes, for photos that need a different crop on phones. */ crop?: string; /** Taller and brighter, with the title at the bottom left on wide screens. For photos with a face in the middle. */ feature?: boolean }> = {
  all: { src: "/images/editorial/shop-horses.jpg", line: "Everything we make. Produced in limited runs.", pos: "center 88%" },
  tees: { src: "/images/editorial/tees-wall-real.jpg", line: "Heavyweight cotton, printed and finished in Portugal.", crop: "object-[0%_50%] md:object-[50%_60%]" },
  hoodies: { src: "/images/editorial/hoodies-douro.jpg", line: "Brushed fleece, cut boxy, made to be lived in.", crop: "object-[58%_30%] md:object-[50%_35%]", feature: true },
  accessories: { src: "/images/accessories_cover.jpg", line: "The finishing pieces." },
};

// King James Version, one for each page of the shop.
const VERSES: Record<string, { text: string; ref: string }> = {
  all: { text: "This is the day which the Lord hath made; we will rejoice and be glad in it.", ref: "Psalm 118:24" },
  tees: { text: "Trust in the Lord with all thine heart; and lean not unto thine own understanding.", ref: "Proverbs 3:5" },
  hoodies: { text: "He shall cover thee with his feathers, and under his wings shalt thou trust.", ref: "Psalm 91:4" },
  accessories: { text: "How beautiful upon the mountains are the feet of him that bringeth good tidings.", ref: "Isaiah 52:7" },
};

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const { c } = await searchParams;
  const cat = CATEGORIES.find((x) => x.id === c);
  const items = cat ? PRODUCTS.filter((p) => p.category === (cat.id as Category)) : PRODUCTS;
  const banner = BANNERS[cat?.id ?? "all"] ?? BANNERS.all;
  const verse = VERSES[cat?.id ?? "all"] ?? VERSES.all;

  return (
    <>
      <section className={`relative min-h-[280px] overflow-hidden bg-ink text-white ${banner.feature ? "h-[52vh] md:h-[72vh]" : "h-[42vh]"}`}>
        <Image src={banner.src} alt="" fill priority sizes="100vw" style={{ objectPosition: banner.pos }} className={`object-cover ${banner.feature ? "opacity-95" : "opacity-75"} ${banner.crop ?? ""}`} />
        <div className={`absolute inset-0 bg-gradient-to-t ${banner.feature ? "from-black/60 via-black/10 via-50%" : "from-black/40"} to-transparent`} />
        <div className={`absolute inset-0 mx-auto flex max-w-[1600px] flex-col items-center justify-end gap-3 px-4 pb-10 text-center sm:px-6 ${banner.feature ? "md:items-start md:text-left" : ""}`}>
          <h1 className="heading text-2xl sm:text-3xl">{cat ? cat.label : "Spring/Summer ’26"}</h1>
          <p className="cap text-white/85">{banner.line}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <nav aria-label="Categories" className="no-scrollbar -mx-4 flex gap-6 overflow-x-auto border-b border-line px-4 py-4 sm:mx-0 sm:px-0">
          <Link href="/shop" className={`cap shrink-0 ${!cat ? "link-u" : "text-muted hover:text-ink"}`}>All</Link>
          {CATEGORIES.map((x) => (
            <Link key={x.id} href={`/shop?c=${x.id}`} className={`cap shrink-0 ${cat?.id === x.id ? "link-u" : "text-muted hover:text-ink"}`}>{x.label}</Link>
          ))}
          <span className="cap ml-auto shrink-0 text-muted">{items.length} {items.length === 1 ? "product" : "products"}</span>
        </nav>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 pt-6 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.slug} p={p} sizes="(min-width:1024px) 25vw, 50vw" />)}
        </div>
      </div>

      {/* The footer adds its own space, so this only needs room above. */}
      <Reveal as="section" key={verse.ref} className="mx-auto max-w-3xl px-6 pt-32 text-center sm:pb-8 sm:pt-44">
        <p className="verse text-balance text-2xl leading-snug sm:text-4xl">“{verse.text}”</p>
        <p className="cap mt-6 text-muted">{verse.ref}</p>
      </Reveal>
    </>
  );
}
