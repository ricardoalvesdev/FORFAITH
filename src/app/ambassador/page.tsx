import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "For Faith Ambassador", description: "Join the community sharing faith, and the pieces that carry it." };

const STEPS = [
  ["Apply", "Tell us who you are, where you share and what your faith means to you."],
  ["Share", "Once you are in, talk about For Faith in your own words and your own way."],
  ["Reach", "Help the message, and the clothes that carry it, find the people who need it."],
];

export default function AmbassadorPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
      <section className="mx-auto max-w-3xl pb-20 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="cap text-muted">The For Faith community</p>
        <h1 className="heading mt-6 text-4xl sm:text-6xl">Pass it on</h1>
        <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-ink-2">For people who wear what they believe and are glad to say why. Join the community sharing faith, and the pieces that carry it.</p>
        <a href="#programme" className="btn mt-10">Explore the programme</a>
      </section>

      <Reveal as="section" className="grid gap-10 border-t border-line pt-12 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <div key={t}>
            <h2 className="cap"><span className="text-gold">0{i + 1}</span> / {t}</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-2">{d}</p>
          </div>
        ))}
      </Reveal>

      <section id="programme" className="mt-24 scroll-mt-20 border-t border-line pt-12 md:grid md:grid-cols-3 md:gap-10">
        <h2 className="heading text-2xl">The programme</h2>
        <div className="mt-6 max-w-xl md:col-span-2 md:mt-0">
          <p className="text-lg leading-relaxed text-ink-2">The full details, including who can join and what ambassadors receive, will be published here when applications open.</p>
          <p className="cap mt-8 inline-block rounded-[4px] bg-paper-2 px-4 py-3">Applications open soon</p>
          <p className="mt-10"><Link href="/house" className="cap link-u">Read our story</Link></p>
        </div>
      </section>
    </div>
  );
}
