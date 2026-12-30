import type { Metadata } from "next";
import Image from "next/image";
import { LoopFilm } from "@/components/LoopFilm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Sustainability", description: "Who makes our beanie and shopping bag, and where the cotton comes from." };

/**
 * The figures are Stanley/Stella's own, read on 30 December 2026 at stanleystella.com/en-eu/sustainability
 * and its page "Choosing our materials consciously".
 * They cover what Stanley/Stella makes, so the page always says whose they are. Check them again when a new report is out.
 * The films and pictures in /images/sustain are Stanley/Stella's too, used with its OK (confirmed 30 December 2026).
 */
const POINTS = [
  { figure: "100%", label: "of fibres certified", text: "Stanley/Stella uses only organic or recycled cotton. Its fibres are certified under independent standards such as GOTS for organic and GRS for recycled.", src: "/images/sustain/cotton.jpg", alt: "Raw cotton fibres, close up" },
  { figure: "2,000+", label: "farmers in Tanzania", text: "About a tenth of its organic cotton is bought directly from farmers, with training and guaranteed purchase agreements.", src: "/images/sustain/farmers.jpg", alt: "Two cotton farmers smiling in their field" },
];

/** Where Stanley/Stella's organic cotton came from in 2025, in percent. */
const ORIGIN: [string, number][] = [["Türkiye", 46], ["India", 45], ["Tanzania", 9]];

const CARE = [
  ["Grown without shortcuts", "The organic cotton Stanley/Stella buys is grown from seed that has not been genetically modified, without chemical pesticides or fertilisers."],
  ["Checked along the way", "Its teams in Türkiye and India speak with the farmers directly, and it regularly tests the raw cotton and the yarn to be sure they are organic."],
  ["Nothing wasted", "Recycled cotton begins as offcuts and leftover yarn, broken down and spun again. Our shopping bag is made entirely from it."],
  ["Made to be used", "The bag is heavy 400 gsm canvas, with cross-stitched handles and taped seams inside. The beanie is a close cotton rib, shaped as it is knitted, with a double-folded brim."],
];

export default function SustainabilityPage() {
  return (
    <>
      {/* The opening film, with the title and the verse over it */}
      <section className="relative text-white">
        <LoopFilm src="/images/sustain/film-opening.mp4" still="/images/sustain/film-opening.jpg" label="Cotton fields from above, a cotton plant, a machine at work and two farmers" className="h-[min(82svh,820px)] min-h-[520px]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-20 text-center sm:pb-16">
          <h1 className="heading text-balance text-3xl sm:text-5xl">Take care of what we were given</h1>
          <p className="verse mx-auto mt-6 max-w-xl text-balance text-xl leading-snug sm:text-2xl">“The earth is the Lord’s, and the fulness thereof.”</p>
          <p className="cap mt-3 text-white/80">Psalm 24:1</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-6 sm:pt-24">
        <LoopFilm src="/images/sustain/film-cotton.mp4" still="/images/sustain/film-cotton.jpg" label="Cotton on the branch, then raw cotton being cleaned" className="aspect-[4/3] md:aspect-[21/9]" />
        <Reveal className="grid gap-x-10 gap-y-12 pt-8 md:grid-cols-3 md:pt-10">
          <div className="max-w-sm">
            <h2 className="heading text-2xl sm:text-3xl">Product</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">Our beanie and shopping bag are made by Stanley/Stella. It starts with the cotton: how it is grown, and what happens to what is left over.</p>
          </div>
          {POINTS.map((p) => (
            <div key={p.label}>
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">{p.figure}</p>
              <p className="cap mt-3">{p.label}</p>
              <p className="mt-3 max-w-md leading-relaxed text-ink-2">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Quality and sourcing */}
      <section className="mx-auto max-w-[1600px] px-4 pt-24 sm:px-6 sm:pt-36">
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-2 md:aspect-[21/10]">
          <Image src="/images/sustain/branch.jpg" alt="Ripe white cotton hanging from a branch among green leaves" fill quality={90} sizes="(min-width:1600px) 1552px, (min-width:768px) 100vw, 150vw" className="object-cover object-[52%_50%]" />
        </div>
        <Reveal className="grid gap-x-10 gap-y-12 pt-8 md:grid-cols-3 md:pt-10">
          <div className="max-w-sm">
            <h2 className="heading text-2xl sm:text-3xl">Quality and sourcing</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">Good clothes begin long before the sewing. We want to know where the cotton comes from, and that it will last.</p>
            <h3 className="cap mt-10">Where the organic cotton grew, 2025</h3>
            <dl className="mt-5 space-y-4">
              {ORIGIN.map(([place, share]) => (
                <div key={place}>
                  <div className="flex justify-between text-sm"><dt>{place}</dt><dd>{share}%</dd></div>
                  <div className="mt-2 h-px bg-line" aria-hidden><div className="h-[3px] -translate-y-px bg-ink" style={{ width: `${share}%` }} /></div>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-2">
            {CARE.map(([title, text]) => (
              <div key={title} className="border-t border-ink pt-5">
                <h3 className="cap">{title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink-2">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
