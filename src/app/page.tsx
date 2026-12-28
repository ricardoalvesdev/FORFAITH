import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS, bySlug, inCategory } from "@/lib/products";

export default function Home() {
  const newIn = PRODUCTS.filter((p) => p.isNew);
  // Apparel not already shown in New in, so the two rows never repeat.
  const more = [...inCategory("hoodies"), ...inCategory("tees")].filter((p) => !p.isNew).slice(0, 4);
  const dove = bySlug("for-faith-dove-pendant")!;
  const cross = bySlug("for-faith-cross-coin-pendant")!;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-white">
        <video className="absolute inset-0 h-full w-full object-cover" src="/images/hero/wheat-sunset.mp4" poster="/images/hero/wheat-sunset.jpg" preload="auto" autoPlay muted loop playsInline aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
        <div className="absolute inset-x-0 bottom-12 flex flex-col items-center gap-4 px-4 text-center sm:bottom-16">
          <h1 className="heading text-2xl sm:text-3xl">Move with purpose</h1>
          <Link href="/shop" className="cap link-u">View collection</Link>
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

      {/* Verse */}
      <Reveal as="section" className="mx-auto max-w-3xl px-6 py-28 text-center sm:py-36">
        <p className="verse text-balance text-2xl leading-snug text-ink sm:text-4xl">“And the light shineth in darkness; and the darkness comprehended it not.”</p>
        <p className="cap mt-6 text-muted">John 1:5</p>
        <p className="mx-auto mt-10 max-w-md text-ink-2">Every piece we make carries a verse. You will find it on the label, and on the page of everything we sell.</p>
      </Reveal>

      {/* Two feature tiles */}
      <section className="mx-auto grid max-w-[1600px] gap-3 px-4 sm:px-6 md:grid-cols-2">
        <Link href="/shop?c=hoodies" className="group relative block aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-auto md:h-[min(85vh,900px)]">
          <Image src="/images/editorial/hoodies-forfaith-real.jpg" alt="Man in a black For Faith sweatshirt with an embroidered blackletter wordmark and cross" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "45% 20%" }} className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/50 to-transparent px-4 pb-10 pt-24 text-white">
            <h2 className="heading text-xl">Hoodies &amp; fleece</h2>
            <span className="cap link-u">Shop hoodies</span>
          </div>
        </Link>
        <Link href="/jewellery" className="group relative block aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-auto md:h-[min(85vh,900px)]">
          <Image src={dove.images[0]} alt="For Faith Dove Pendant" fill sizes="(min-width:768px) 50vw, 100vw" className="img-zoom object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-4 pb-10">
            <h2 className="heading text-xl">14kt gold jewellery</h2>
            <span className="cap link-u">Discover jewellery</span>
          </div>
        </Link>
      </section>

      {/* More apparel */}
      <Reveal as="section" className="mx-auto max-w-[1600px] px-4 pt-20 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="cap">The essentials</h2>
          <Link href="/shop" className="cap link-u">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {more.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </Reveal>

      {/* Jewellery banner */}
      <Reveal as="section" className="mt-24 bg-paper-2">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px]">
            <Image src={cross.images[1]} alt="For Faith Cross Coin Pendant on a wheat chain" fill sizes="(min-width:768px) 40vw, 90vw" className="object-cover" />
          </div>
          <div className="max-w-md md:py-24">
            <p className="cap text-gold">New · 14kt gold</p>
            <h2 className="heading mt-4 text-2xl sm:text-3xl">The Cross Coin</h2>
            <p className="mt-5 text-ink-2">A hand-hammered coin with a raised cross, and Luke 9:23 on the back. Joining the Dove Pendant in our gold line.</p>
            <p className="verse mt-6 text-lg">“Take up his cross daily, and follow me.”</p>
            <Link href="/jewellery" className="btn mt-9">Discover jewellery</Link>
          </div>
        </div>
      </Reveal>

      {/* The House */}
      <Reveal as="section" className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.1fr]">
          <div className="relative aspect-[2/3] overflow-hidden bg-paper-2">
            <Image src="/images/editorial/house-ridge-v3.jpg" alt="A young man on a misty ridge at sunrise, arms open, face to the light" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </div>
          <div className="relative hidden aspect-[2/3] overflow-hidden bg-paper-2 md:block">
            <Image src="/images/editorial/house-hillside-v3.jpg" alt="Friends sitting on a hillside at sunrise, laughing over a hot drink" fill sizes="33vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center py-10 md:px-10 lg:px-14">
            <p className="cap flex items-center gap-3 text-gold"><span className="h-px w-8 bg-gold" aria-hidden />The House</p>
            <h2 className="heading mt-6 text-3xl leading-[1.05] sm:text-4xl lg:text-[2.6rem]">For those <span className="whitespace-nowrap">who believe</span></h2>
            <p className="mt-6 max-w-sm text-[1.05rem] leading-relaxed text-ink-2">For Faith is a small house in Portugal making clothes and gold for people who carry their faith quietly and wear it every day.</p>
            <p className="cap mt-6 text-muted">Limited runs · Made to last</p>
            <div className="mt-10">
              <Link href="/house" className="btn">Read our story</Link>
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}
