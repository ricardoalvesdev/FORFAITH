import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Packaging } from "@/components/Packaging";
import { Reveal } from "@/components/Reveal";
import { FEATURES } from "@/lib/offers";

export const metadata: Metadata = { title: "The House", description: "Who we are, what we believe and how we make things." };

const VALUES = [
  ["Faith first", "Every piece starts with a verse. It is printed on the label and written on the page, so the meaning travels with the clothes."],
  ["Limited runs", "We make small quantities and remake what people love. Nothing is designed to be thrown away next season."],
  ["Made in Portugal", "Our tees and hoodies are cut, sewn and finished by family workshops in the north of Portugal."],
];

export default function HousePage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-20 text-center sm:pt-28">
        <p className="cap text-muted">The House</p>
        <h1 className="heading mt-5 text-3xl sm:text-5xl">For those who believe</h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-2">For Faith makes clothes for people who carry their faith quietly and wear it every day. We make a few things well, and we build slowly from there.</p>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-2 md:aspect-[21/9]">
          <Image src="/images/editorial/house-cliff.jpg" alt="Man in the black For Faith T-shirt on a cliff, looking out over a rough grey sea" fill priority sizes="(min-width:1600px) 1552px, (min-width:768px) 100vw, 190vw" className="object-cover object-[76%_50%] md:object-center" />
        </div>
      </div>

      {/* The story */}
      <section className="mx-auto grid max-w-[1600px] items-center gap-10 px-4 pt-24 sm:px-6 sm:pt-32 md:grid-cols-2 md:gap-16">
        <Reveal className="max-w-lg md:order-2">
          <p className="cap text-muted">Why we began</p>
          <h2 className="heading mt-4 text-2xl sm:text-3xl">Faith lives in ordinary days</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-2">
            <p>In a quiet room before anyone else is awake. On the walk to work. On the steps after a service, when nobody wants to go home yet.</p>
            <p>We wanted clothes for those moments. Not a costume for Sunday, and not a slogan. Something well made that reminds you, quietly, of what you already believe.</p>
            <p>So every piece we make begins with a verse, and carries it wherever you go.</p>
          </div>
        </Reveal>
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
          <Image src="/images/editorial/white-room-reading.jpg" quality={90} alt="Woman in the grey zip hoodie reading a Bible on a wooden chair in a sunlit white room" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-10 px-4 pt-24 sm:px-6 md:grid-cols-3">
        {VALUES.map(([t, d]) => (
          <Reveal key={t} className="border-t border-ink pt-6">
            <h2 className="cap">{t}</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{d}</p>
          </Reveal>
        ))}
      </section>

      <section id="made" className="mx-auto grid max-w-[1600px] scroll-mt-20 items-center gap-10 px-4 pt-28 sm:px-6 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-[3/4] bg-paper-2"><Image src="/images/AboutUs/atelier.jpg" alt="The atelier" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" /></div>
          <div className="relative mt-12 aspect-[3/4] bg-paper-2"><Image src="/images/AboutUs/studio.jpg" alt="The design studio" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" /></div>
        </div>
        <Reveal className="max-w-md md:px-8">
          <p className="cap text-muted">Made in Portugal</p>
          <h2 className="heading mt-4 text-2xl sm:text-3xl">Close to home, by hand</h2>
          <p className="mt-5 leading-relaxed text-ink-2">We design in our studio and make everything within a few hours of it. That means we know the people who sew our hoodies, and we can visit them on a Tuesday.</p>
          <p className="verse mt-8 text-xl leading-snug">“Whatsoever ye do, do it heartily, as to the Lord.”</p>
          <p className="cap mt-2 text-muted">Colossians 3:23</p>
        </Reveal>
      </section>

      {FEATURES.packaging && <Packaging />}

      {/* Closing photo with the way on */}
      <section className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6 sm:pt-32">
        <div className="relative md:aspect-[21/9] md:bg-ink md:text-white">
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-2 md:absolute md:inset-0 md:aspect-auto">
            <Image src="/images/editorial/sofa-friends-film.jpg" alt="Four friends in For Faith talking on a big cream sofa in the sun" fill sizes="(min-width:1600px) 1552px, (min-width:768px) 100vw, 220vw" className="object-cover object-[27%_50%]" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-black/75 via-black/10 to-transparent md:block" aria-hidden />
          </div>
          <div className="flex flex-col items-center gap-5 px-6 pt-8 text-center md:absolute md:inset-x-0 md:bottom-0 md:pb-10 md:pt-0">
            <h2 className="heading text-2xl sm:text-3xl">Come as you are</h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn md:!bg-white md:!text-ink">Shop the collection</Link>
              <Link href="/ambassador" className="btn btn-line md:!border-white md:!bg-transparent md:!text-white">Join us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
