import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { bySlug, eur, inCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Jewellery",
  description: "Solid 14kt gold pendants by For Faith: the Dove and the Cross Coin. Hand-finished, hallmarked and made to be kept.",
};

const LENGTHS = [
  { cm: 45, name: "Collarbone", text: "Sits just below the collarbone. Close and quiet, easy under a crew neck." },
  { cm: 50, name: "Classic", text: "Falls to the top of the chest. Our most chosen length and the one in our photos." },
  { cm: 55, name: "Long", text: "Rests mid-chest. Made to be seen over a tee or under an open shirt." },
];

const CARE = [
  ["Solid 14kt gold", "Not plated or filled. Gold that will not wear through, hallmarked in Portugal."],
  ["Hand-finished", "Every pendant is polished and checked by hand before it leaves the workshop."],
  ["Lifetime repairs", "If a clasp or link ever fails, send it back and we will repair it at no cost."],
  ["Caring for it", "Take it off to swim or shower. Polish with a soft dry cloth now and then."],
];

export default function JewelleryPage() {
  const pieces = inCategory("jewellery");
  const dove = bySlug("for-faith-dove-pendant")!;
  const cross = bySlug("for-faith-cross-coin-pendant")!;
  const ring = bySlug("for-faith-cross-signet-ring")!;

  return (
    <>
      {/* Hero */}
      <section className="bg-paper-2">
        <div className="mx-auto grid max-w-[1600px] items-center md:min-h-[calc(100svh-86px)] md:grid-cols-2">
          <div className="order-2 px-4 pb-16 pt-4 sm:px-6 md:order-1 md:px-16 md:py-24">
            <p className="cap text-gold">Jewellery</p>
            <h1 className="heading mt-5 text-3xl leading-tight sm:text-5xl">14kt gold.<br />Made to be kept.</h1>
            <p className="mt-6 max-w-md text-ink-2">Pendants and a signet ring, each a symbol of the faith, hand-finished in solid gold. Meant to be worn every day and handed down.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#pieces" className="btn">Shop jewellery</a>
              <a href="#meaning" className="btn btn-line">The meaning</a>
            </div>
          </div>
          <div className="relative order-1 aspect-square overflow-hidden md:order-2 md:aspect-auto md:h-full">
            <Image src={dove.images[0]} alt="For Faith Dove Pendant in 14kt gold" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* The pieces */}
      <Reveal as="section" className="mx-auto max-w-[1600px] scroll-mt-20 px-4 pt-20 sm:px-6" >
        <div id="pieces" className="scroll-mt-24" />
        <div className="mb-6 flex items-end justify-between">
          <h2 className="cap">The pieces</h2>
          <p className="cap text-muted">{pieces.length} pieces</p>
        </div>
        <div className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {pieces.map((p) => (
            <Link key={p.slug} href={`/p/${p.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
                <Image src={p.images[0]} alt={p.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" style={{ scale: p.zoom }} className="img-zoom object-cover" />
                {p.comingSoon && <span className="cap absolute left-4 top-4 bg-white px-2 py-1">Coming soon</span>}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="cap">{p.title}</p>
                  <p className="cap mt-1 text-muted">{p.colour} · {p.sizeLabel === "Ring size" ? `EU ${p.sizes[0]}–${p.sizes[p.sizes.length - 1]}` : p.sizes.join(" / ")}</p>
                </div>
                <p className="cap">{eur(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>

      {/* Meaning: words only, so the product photos above are not repeated */}
      <section id="meaning" className="mt-28 scroll-mt-20 bg-ink text-white">
        <div className="mx-auto max-w-[1600px] px-4 py-24 sm:px-6 sm:py-28">
          <p className="cap text-center text-white/50">The meaning</p>
          <h2 className="heading mx-auto mt-5 max-w-2xl text-balance text-center text-2xl sm:text-3xl">Three symbols, worn close</h2>
          <div className="mt-16 grid gap-px overflow-hidden bg-white/10 md:grid-cols-3">
            {[
              { n: "I", p: dove, symbol: "The Dove", body: "At the baptism of Jesus the Spirit descended like a dove. Since then the dove has stood for the Holy Spirit, for peace and for new beginnings. Ours carries a single stone in its beak, like the dove that returned to Noah." },
              { n: "II", p: cross, symbol: "The Cross", body: "The cross is the centre of the faith: sacrifice, forgiveness and hope. We set it on an old coin shape, worn smooth at the edges, as a reminder to carry it daily." },
              { n: "III", p: ring, symbol: "The Seal", body: "A signet was once how you sealed a promise. Ours carries the cross, so the promise is one you make every morning, and wear on the hand you give with." },
            ].map(({ n, p, symbol, body }) => (
              <Reveal key={symbol} className="flex flex-col bg-ink p-8 sm:p-12">
                <p className="heading text-gold">{n}</p>
                <h3 className="heading mt-8 text-xl">{symbol}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{body}</p>
                <blockquote className="verse mt-auto pt-10 text-xl leading-snug">“{p.verse.text}”</blockquote>
                <p className="cap mt-3 text-white/45">{p.verse.ref}</p>
                <Link href={`/p/${p.slug}`} className="cap link-u mt-8 w-fit text-white/80 hover:text-white">{p.title.replace("For Faith ", "")}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chain lengths */}
      <section id="lengths" className="mx-auto max-w-[1600px] scroll-mt-20 px-4 pt-28 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-[420px]">
            {/* Neck and shoulders with the three chain lengths hanging from the base of the neck */}
            <svg viewBox="0 0 300 260" className="w-full" role="img" aria-label="Where each chain length sits">
              <path d="M112 30 L112 128 C 70 140, 30 165, 14 260 M188 30 L188 128 C 230 140, 270 165, 286 260" fill="none" stroke="#c9c9c9" strokeWidth="1.5" />
              {[{ y: 172, cm: 45 }, { y: 198, cm: 50 }, { y: 228, cm: 55 }].map(({ y, cm }) => (
                <g key={cm} opacity={cm === 50 ? 1 : 0.55}>
                  <path d={`M 114 122 Q 150 ${2 * y - 122} 186 122`} fill="none" stroke="#b8913f" strokeWidth={cm === 50 ? 2 : 1.2} />
                  <circle cx="150" cy={y} r={cm === 50 ? 5 : 3.5} fill="#b8913f" />
                  <text x="204" y={y + 4} fontSize="10" fill="#111" letterSpacing="1.5">{cm} CM</text>
                </g>
              ))}
            </svg>
          </Reveal>
          <div>
            <h2 className="cap">Choosing a length</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {LENGTHS.map((l) => (
                <div key={l.cm} className="grid grid-cols-[90px_1fr] gap-4 py-6">
                  <p className="heading text-lg">{l.cm} cm</p>
                  <div>
                    <p className="cap">{l.name}</p>
                    <p className="mt-2 text-ink-2">{l.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Craft and care */}
      <section className="mx-auto max-w-[1600px] px-4 pt-28 sm:px-6">
        <h2 className="cap mb-8">Craft &amp; care</h2>
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {CARE.map(([t, d]) => (
            <div key={t} className="bg-white p-7">
              <p className="cap">{t}</p>
              <p className="mt-3 leading-relaxed text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gifting */}
      <Reveal as="section" className="mx-auto mt-28 max-w-[1600px] px-4 sm:px-6">
        <div className="grid overflow-hidden bg-ink text-white md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto">
            <Image src={cross.images[1]} alt="" fill sizes="(min-width:768px) 50vw, 100vw" style={{ objectPosition: "center 78%" }} className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-14">
            <p className="cap text-white/60">Gifting</p>
            <h2 className="heading mt-4 text-2xl sm:text-3xl">For the days that matter</h2>
            <p className="mt-5 max-w-md text-white/75">Baptisms, confirmations, weddings, ordinations. Every piece arrives in a For Faith box with a hand-written card, and the verse it carries.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Baptism", "Confirmation", "Wedding", "Christmas"].map((o) => <span key={o} className="cap border border-white/30 px-3 py-2">{o}</span>)}
            </div>
            <a href="#pieces" className="btn btn-light mt-10 w-fit">Choose a piece</a>
          </div>
        </div>
      </Reveal>
    </>
  );
}
