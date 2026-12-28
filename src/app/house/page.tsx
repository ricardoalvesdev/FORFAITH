import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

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
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-2">For Faith makes clothes and gold for people who carry their faith quietly and wear it every day. We make a few things well, and we build slowly from there.</p>
      </section>

      <div className="mx-auto grid max-w-[1600px] gap-3 px-4 sm:px-6 md:grid-cols-[1.3fr_1fr]">
        <div className="relative aspect-[4/3] bg-paper-2 md:aspect-auto md:h-[80vh]">
          <Image src="/images/AboutUs/valley.jpg" alt="The Douro valley" fill sizes="(min-width:768px) 56vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/5] bg-paper-2 md:aspect-auto md:h-[80vh]">
          <Image src="/images/AboutUs/terraces.jpg" alt="Terraced hills in the north of Portugal" fill sizes="(min-width:768px) 44vw, 100vw" className="object-cover" />
        </div>
      </div>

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
          <p className="mt-5 leading-relaxed text-ink-2">We design in our studio and make everything within a few hours of it. That means we know the people who sew our hoodies and finish our gold, and we can visit them on a Tuesday.</p>
          <p className="verse mt-8 text-xl leading-snug">“Whatsoever ye do, do it heartily, as to the Lord.”</p>
          <p className="cap mt-2 text-muted">Colossians 3:23</p>
          <Link href="/shop" className="btn mt-10">Shop the collection</Link>
        </Reveal>
      </section>
    </>
  );
}
