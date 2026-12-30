import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import data from "@/lib/packaging.json";
import { BoxModel } from "./BoxModel";

export const metadata: Metadata = { title: "Packaging prototype", robots: { index: false } };

const FILES = [
  ["paper-models.pdf", "Paper models", "Both boxes in miniature on A4. Print, cut and fold them today."],
  ["printer-brief.pdf", "Printer brief", "One page with sizes, board, ink and what to ask for. Send this first."],
  ["box-tshirt.pdf", "T-shirt box", "Real size, outside and inside, with cut and fold lines."],
  ["box-hoodie.pdf", "Hoodie box", "Real size, outside and inside, with cut and fold lines."],
  ["verse-cards.pdf", "Verse cards", `${data.verses.length} verses and one shared back, with bleed and cut marks.`],
];

export default function PackagingPrototype() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-6">
      <p className="cap text-muted"><Link href="/drafts" className="link-u">Drafts to approve</Link></p>
      <h1 className="heading mt-4 text-3xl sm:text-4xl">Packaging prototype</h1>
      <div className="mt-8"><BoxModel /></div>

      <section className="grid gap-10 pt-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="heading text-xl">Sizes</h2>
          <table className="mt-5 w-full text-left">
            <thead className="cap text-muted"><tr><th className="py-3 font-medium">Box</th><th className="py-3 font-medium">Inside</th><th className="py-3 font-medium">Flat sheet</th></tr></thead>
            <tbody className="divide-y divide-line border-y border-line">
              {Object.values(data.boxes).map((b) => (
                <tr key={b.name}><td className="py-3.5 font-semibold">{b.name}</td><td>{b.inner.join(" × ")} mm</td><td>{b.sheet.join(" × ")} mm</td></tr>
              ))}
              <tr><td className="py-3.5 font-semibold">Verse card</td><td colSpan={2}>105 × 74 mm</td></tr>
              <tr><td className="py-3.5 font-semibold">Tissue</td><td colSpan={2}>500 × 700 mm, off-white, unprinted</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="heading text-xl">Files</h2>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {FILES.map(([file, name, what]) => (
              <li key={file} className="grid gap-1 py-3.5 sm:grid-cols-[150px_1fr_auto] sm:gap-5">
                <span className="font-semibold">{name}</span><span className="text-ink-2">{what}</span>
                <a href={`/drafts/packaging/${file}`} target="_blank" className="cap link-u">Open PDF</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pt-20">
        <h2 className="heading text-xl">Verse cards</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {data.verses.map((v) => (
            <li key={v.ref + v.text} className="flex aspect-[105/74] flex-col items-center justify-center bg-[#f4efe4] px-3 text-center font-serif">
              <p className="text-balance text-[0.7rem] leading-snug sm:text-[0.85rem]">{v.text}</p>
              <p className="mt-2 text-[0.55rem] uppercase tracking-[0.08em]">{v.ref}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
