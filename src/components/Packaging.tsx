import Image from "next/image";
import { LoopVideo } from "./LoopVideo";

const INSIDE = [
  ["The box", "Matt black, with the name pressed into the lid. Sturdy enough to keep."],
  ["The tissue", "Soft off-white paper, printed with the name in white and folded by hand."],
  ["The label", "Sewn inside the collar, with a verse written out in full."],
  ["The card", "Heavy cotton paper, printed with scripture. Keep it, or pass it on."],
];

const SHOTS = [
  ["studio-open-box.jpg", "Open black For Faith box with a folded white T-shirt, printed tissue paper and a verse card", "col-span-2 md:col-span-1"],
  ["studio-verse-tag.jpg", "Label inside the collar of a white T-shirt, printed with Psalm 46:1", ""],
  ["studio-verse-card.jpg", "Hand holding a cream card printed with 2 Corinthians 5:7 over the open box", ""],
];

/** What arrives at the door: the unboxing film, the open box, the label and the verse card. */
export function Packaging() {
  return (
    <section id="packaging" className="mx-auto max-w-[1600px] scroll-mt-20 px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="mb-10 max-w-xl">
        <p className="cap text-muted">How it arrives</p>
        <h2 className="heading mt-4 text-2xl sm:text-3xl">Opened like a gift</h2>
      </div>
      <div className="relative aspect-video overflow-hidden bg-paper-2">
        <LoopVideo src="/images/growth/studio-unboxing.mp4" poster="/images/growth/studio-box-closed.jpg" label="A black For Faith box opening to show a wrapped gift with a verse card on top" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        {SHOTS.map(([file, alt, span]) => (
          <div key={file} className={`relative aspect-[4/5] overflow-hidden bg-paper-2 ${span}`}>
            <Image src={`/images/growth/${file}`} alt={alt} fill quality={90} sizes={span ? "(min-width:768px) 33vw, 100vw" : "(min-width:768px) 33vw, 50vw"} className="object-cover" />
          </div>
        ))}
      </div>
      <dl className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
        {INSIDE.map(([t, d]) => (
          <div key={t}>
            <dt className="cap">{t}</dt>
            <dd className="mt-2 max-w-sm leading-relaxed text-ink-2">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
