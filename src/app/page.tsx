import Image from "next/image";
import Link from "next/link";
import { AmbientVideo } from "@/components/AmbientVideo";
import { CardSwap } from "@/components/CardSwap";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/products";

/** Three ways further in: the brand, the community and how things are made.
    The supplier-*.jpg pictures belong to Stanley/Stella, used with its OK (confirmed 30 December 2026). Our own are in images/panels/ours. */
const PANELS = [
  { href: "/house", over: "Who we are", title: "Our brand", src: "/images/editorial/supplier-brand.jpg", alt: "Smiling person with the hood of a blue hoodie pulled tight" },
  { href: "/ambassador", over: "For Faith ambassadors", title: "Our network", src: "/images/editorial/supplier-network.jpg", alt: "Man looking through a rail of T-shirts" },
  { href: "/sustainability", over: "How it is made", title: "Sustainability", src: "/images/editorial/supplier-sustainability.jpg", alt: "Hands holding a green cotton boll on the plant" },
];

export default function Home() {
  // The accessories have a row of their own further down; the caps, the beanie and the bag stay out of New in.
  const caps = PRODUCTS.filter((p) => ["faith-cap", "faith-beanie", "psalm-bag"].includes(p.family));
  const accessories = PRODUCTS.filter((p) => ["faith-cap-beige", "faith-beanie-navy", "psalm-shopping-bag-teal", "faith-crew-socks-white"].includes(p.slug));
  const newIn = PRODUCTS.filter((p) => p.isNew && !caps.includes(p));
  // The hoodie takes the Emblem tee's place in the row, and the tee takes the hoodie's.
  const tee = newIn.findIndex((p) => p.slug === "for-faith-emblem-tee-white");
  const hoodie = newIn.findIndex((p) => p.slug === "for-faith-zip-hoodie-grey");
  if (tee >= 0 && hoodie >= 0) [newIn[tee], newIn[hoodie]] = [newIn[hoodie], newIn[tee]];
  // Pieces not already shown in the rows above, so nothing repeats.
  const more = PRODUCTS.filter((p) => (caps.includes(p) && !accessories.includes(p)) || (!p.isNew && p.family !== "crew-socks")).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-white">
        {/* The sun sits a little left of the middle of the film (47% on average): hang the film by that point so the sun stands above the verse. */}
        <video className="absolute left-1/2 top-1/2 aspect-video w-[calc(max(100vw,177.78svh,996px)*1.06)] max-w-none -translate-x-[47.35%] -translate-y-1/2 object-cover" src="/images/hero/sunrise-loop.mp4" poster="/images/hero/sunrise-loop.jpg" preload="auto" autoPlay muted loop playsInline aria-hidden />
        {/* The clouds behind the verse are bright: shade the top edge for the menu and the middle for the text. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(30_18_8/0.4),rgb(30_18_8/0.08)_22%,rgb(30_18_8/0.12)_42%,rgb(30_18_8/0.36)_64%,rgb(30_18_8/0.42))]" />
        <div className="relative flex h-full flex-col items-center px-6 pb-28 pt-28 text-center [text-shadow:0_0_18px_rgb(40_22_8/0.55),0_1px_3px_rgb(40_22_8/0.35)] sm:pb-16">
          <h1 className="sr-only">For Faith</h1>
          <div className="mb-[2svh] mt-auto max-w-3xl sm:mb-[6svh]">
            <p className="verse text-balance text-2xl leading-snug sm:text-4xl">“For with God nothing shall be impossible.”</p>
            <p className="cap mt-6 text-white/80">Luke 1:37</p>
          </div>
          <Link href="/shop" className="cap link-u mt-8">View collection</Link>
        </div>
      </section>

      {/* New in */}
      <Reveal as="section" className="pt-16 sm:pt-20">
        <div className="mx-auto mb-6 flex max-w-[1600px] items-end justify-between px-4 sm:px-6">
          <h2 className="cap">New in</h2>
          <Link href="/shop" className="cap link-u">Shop all</Link>
        </div>
        <Carousel label="New in">
          {newIn.map((p) => <ProductCard key={p.slug} p={p} />)}
        </Carousel>
      </Reveal>

      {/* Two feature tiles */}
      <section className="mx-auto mt-20 grid max-w-[1600px] gap-3 px-4 sm:mt-28 sm:px-6 md:grid-cols-2">
        <Link href="/shop?c=hoodies" className="group relative block aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-auto md:h-[min(85vh,900px)]">
          <Image src="/images/editorial/hoodies-studio-framed.jpg" quality={90} alt="Man in the brown For Faith zip hoodie, half turned, against a pale grey studio wall" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "50% 0%" }} className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/50 to-transparent px-4 pb-10 pt-24 text-white">
            <h2 className="heading text-xl">Hoodies</h2>
            <span className="cap link-u">Shop hoodies</span>
          </div>
        </Link>
        <Link href="/shop?c=tees" className="group relative block aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-auto md:h-[min(85vh,900px)]">
          <Image src="/images/editorial/tees-white-front.jpg" quality={90} alt="Model facing the camera in the white T-shirt with a small For Faith on the chest" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "50% 0%" }} className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-4 pb-10 pt-28 text-white">
            <h2 className="heading text-xl">T-shirts</h2>
            <span className="cap link-u">Shop T-shirts</span>
          </div>
        </Link>
      </section>

      {/* Accessories */}
      <Reveal as="section" className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6 sm:pt-36">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="cap">Accessories</h2>
          <Link href="/shop?c=accessories" className="cap link-u">View all</Link>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-y-10 sm:px-0 lg:grid-cols-4 [&>*]:w-[72%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
          {accessories.map((p) => <ProductCard key={p.slug} p={p} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 72vw" />)}
        </div>
      </Reveal>

      {/* Campaign: one picture with a verse on the rock face, above the man. */}
      <Reveal as="section" className="relative mt-24 sm:mt-36">
        <Link href="/shop?c=tees" aria-label="Shop T-shirts" className="relative block aspect-[6/5] w-full overflow-hidden bg-paper-2 md:aspect-video md:max-h-[100svh]">
          <Image src="/images/editorial/god-is-great-mountain.jpg" alt="A man in a God Is Great T-shirt on a green ridge, looking up at a mountain in the clouds" fill quality={90} sizes="(min-width:768px) 100vw, 150vw" className="object-cover object-[72%_60%]" />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_36%,rgb(12_18_26/0.42),transparent)]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-[36%] -translate-y-1/2 px-6 text-center text-white [text-shadow:0_0_18px_rgb(12_18_26/0.5),0_1px_3px_rgb(12_18_26/0.35)]">
          <p className="verse text-balance text-2xl leading-snug sm:text-4xl">“I will lift up mine eyes unto the hills.”</p>
          <p className="cap mt-4 text-white/85 sm:mt-6">Psalm 121:1</p>
        </div>
      </Reveal>

      {/* More apparel */}
      <Reveal as="section" className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6 sm:pt-36">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="cap">The essentials</h2>
          <Link href="/shop" className="cap link-u">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {more.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </Reveal>

      {/* Psalms: a row of cards to go through by hand */}
      <Reveal as="section" className="pt-24 sm:pt-32">
        <div className="mb-10 px-6 text-center sm:mb-14">
          <h2 className="heading text-2xl sm:text-3xl">A psalm for today</h2>
          <p className="mx-auto mt-3 max-w-[34ch] text-balance text-[15px] leading-relaxed text-ink-2 sm:mt-4 sm:max-w-none sm:text-base">Share a message of hope with someone you love.</p>
        </div>
        <CardSwap />
      </Reveal>

      {/* Our brand, our network, sustainability: side by side, edge to edge; a row to swipe on phones */}
      <section className="no-scrollbar mt-24 flex h-[26rem] snap-x snap-mandatory overflow-x-auto sm:mt-36 md:grid md:h-[32rem] md:grid-cols-3 lg:h-[36rem]">
        {PANELS.map((p) => (
          <Link key={p.href} href={p.href} className="group relative block w-[86%] shrink-0 snap-center overflow-hidden bg-ink text-center text-white md:w-auto">
            <Image src={p.src} alt={p.alt} fill quality={90} sizes="(min-width:1280px) 46vw, (min-width:768px) 60vw, 170vw" className="img-zoom object-cover object-[50%_38%]" />
            <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/30" aria-hidden />
            <div className="absolute inset-0 flex flex-col items-center justify-between p-8 lg:p-12">
              <p className="cap">{p.over}</p>
              <h2 className="text-3xl tracking-tight lg:text-4xl">{p.title}</h2>
              <span className="btn btn-line !h-9 !border-white/60 !px-5 !text-[0.7rem] !text-white group-hover:!bg-white group-hover:!text-ink">Learn more</span>
            </div>
          </Link>
        ))}
      </section>

      {/* The House: the film fills the section, with a short line of text along the bottom so the faces stay clear.
          The negative margin closes the usual gap, so the film runs straight into the footer. */}
      <section className="relative isolate -mb-32 mt-24 h-[min(100svh,760px)] overflow-hidden bg-ink text-white md:h-auto md:aspect-video md:max-h-[100svh] md:min-h-[560px] md:w-full">
        <AmbientVideo src="/images/editorial/faces-film-title.mp4" phoneSrc="/images/editorial/faces-film-title-phone.mp4" still="/images/editorial/faces-film.jpg" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/30 to-transparent" aria-hidden />
        <div className="relative mx-auto flex h-full max-w-[1600px] items-end px-6 pb-10 md:pb-12">
          <div className="flex w-full flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="heading text-2xl leading-tight md:text-3xl">For those who believe</h2>
            <Link href="/house" className="cap link-u">Read our story</Link>
          </div>
        </div>
      </section>
    </>
  );
}
