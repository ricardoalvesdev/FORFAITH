import Image from "next/image";
import Link from "next/link";
import { AmbientVideo } from "@/components/AmbientVideo";
import { Carousel } from "@/components/Carousel";
import { FadeOnScroll } from "@/components/FadeOnScroll";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  // The caps have a row of their own further down.
  const caps = PRODUCTS.filter((p) => p.family === "faith-cap");
  const newIn = PRODUCTS.filter((p) => p.isNew && !caps.includes(p));
  // The hoodie takes the Emblem tee's place in the row, and the tee takes the hoodie's.
  const tee = newIn.findIndex((p) => p.slug === "for-faith-emblem-tee-white");
  const hoodie = newIn.findIndex((p) => p.slug === "for-faith-zip-hoodie-grey");
  if (tee >= 0 && hoodie >= 0) [newIn[tee], newIn[hoodie]] = [newIn[hoodie], newIn[tee]];
  // Pieces not already shown in New in, so the two rows never repeat.
  const more = PRODUCTS.filter((p) => !p.isNew).slice(0, 4);

  return (
    <>
      {/* Hero: the big logo holds still while the film scrolls behind it, then leaves with the film.
          The header shows its own small logo once this one has gone (see SiteHeader).
          No overflow-hidden on the section: it would stop the logo from sticking. */}
      <section className="relative h-[100svh] min-h-[560px] bg-ink text-white">
        <video className="absolute inset-0 h-full w-full object-cover" src="/images/hero/wheat-sunset.mp4" poster="/images/hero/wheat-sunset.jpg" preload="auto" autoPlay muted loop playsInline aria-hidden />
        {/* Even shade, a little deeper at the bottom, so the verse reads against the sun. */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-black/30" />
        <FadeOnScroll className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-12 text-center sm:pb-16">
          <p className="verse max-w-3xl text-balance text-xl leading-snug sm:text-3xl">“And the light shineth in darkness; and the darkness comprehended it not.”</p>
          <p className="cap mt-5 text-white/80">John 1:5</p>
          <p className="mt-6 max-w-md leading-relaxed text-white/90">Every piece we make carries a verse. You will find it on the label, and on the page of everything we sell.</p>
        </FadeOnScroll>
        <div className="pointer-events-none absolute inset-0">
          <h1 id="hero-logo" className="wordmark sticky top-[calc(44svh-4.675vw)] whitespace-nowrap text-center text-[9.35vw] leading-none min-[900px]:top-[calc(44svh-3.91vw)] min-[900px]:text-[7.82vw]">For Faith</h1>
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
          <Image src="/images/editorial/hoodies-open-arms-film.jpg" quality={90} alt="Woman laughing in the rain by the river, arms open, a grey zip hoodie over her shoulders" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "50% 45%" }} className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/50 to-transparent px-4 pb-10 pt-24 text-white">
            <h2 className="heading text-xl">Hoodies</h2>
            <span className="cap link-u">Shop hoodies</span>
          </div>
        </Link>
        <Link href="/shop?c=tees" className="group relative block aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-auto md:h-[min(85vh,900px)]">
          <Image src="/images/editorial/tees-stone-wall.jpg" quality={90} alt="Man seen from behind against a sunlit stone wall, head bowed, in the black For Faith T-shirt" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "50% 100%" }} className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/50 to-transparent px-4 pb-10 pt-24 text-white">
            <h2 className="heading text-xl">T-shirts</h2>
            <span className="cap link-u">Shop T-shirts</span>
          </div>
        </Link>
      </section>

      {/* One piece, every colour */}
      <Reveal as="section" className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6 sm:pt-36">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="cap">The Faith Cap</h2>
          <Link href="/shop?c=accessories" className="cap link-u">View all</Link>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 [&>*]:w-[72%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
          {caps.map((p) => <ProductCard key={p.slug} p={p} sizes="(min-width:640px) 33vw, 72vw" spinning />)}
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

      {/* The House: the film fills the section. She stays left of centre, so the text takes the empty side.
          The negative margin closes the usual gap, so the film runs straight into the footer. */}
      <section className="relative isolate -mb-32 mt-24 h-[min(100svh,760px)] overflow-hidden bg-ink text-white md:h-auto md:aspect-video md:max-h-[100svh] md:min-h-[560px] md:w-full">
        <AmbientVideo src="/images/editorial/house-film.mp4" still="/images/editorial/house-film.jpg" className="absolute inset-0 h-full w-full object-cover object-[46%_50%] md:object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 via-45% to-transparent to-75% md:bg-gradient-to-l md:from-black/70 md:via-black/30 md:via-50% md:to-100%" aria-hidden />
        <div className="relative mx-auto flex h-full max-w-[1600px] items-end px-6 pb-12 md:items-center md:justify-end md:pb-0 md:pr-[6vw]">
          <Reveal className="max-w-sm">
            <p className="cap flex items-center gap-3 text-white/80"><span className="h-px w-8 bg-white/60" aria-hidden />The House</p>
            <h2 className="heading mt-5 text-3xl leading-[1.05] sm:text-4xl lg:text-[2.6rem]">For those <span className="whitespace-nowrap">who believe</span></h2>
            <p className="mt-5 leading-relaxed text-white/90 md:mt-6 md:text-[1.05rem]">For Faith is a small house in Portugal making clothes for people who carry their faith quietly and wear it every day.</p>
            <p className="cap mt-5 text-white/70 md:mt-6">Limited runs · Made to last</p>
            <Link href="/house" className="btn btn-light mt-8 md:mt-10">Read our story</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
