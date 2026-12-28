import type { Metadata } from "next";

export const metadata: Metadata = { title: "Help" };

const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "shipping",
    title: "Shipping",
    body: (
      <>
        <p>We ship across Europe from Portugal. Standard shipping is €5. Express shipping is free on orders over €150.</p>
        <p>Orders placed before 14:00 CET ship the same working day. Delivery usually takes 2 to 5 working days.</p>
      </>
    ),
  },
  {
    id: "returns",
    title: "Returns",
    body: (
      <>
        <p>Returns are accepted within 14 days of delivery. Items must be unworn and in the original packaging. Engraved jewellery cannot be returned.</p>
        <p>Register your return by email and we will send you a label. Refunds go back to your original payment method within 5 working days of the return arriving.</p>
      </>
    ),
  },
  {
    id: "sizing",
    title: "Sizing",
    body: (
      <>
        <p><strong className="font-medium text-ink">T-shirts and hoodies</strong> are cut boxy and slightly oversized. Take your usual size, or size down for a closer fit.</p>
        <p><strong className="font-medium text-ink">Rings</strong> use EU sizes, which are the inside circumference in millimetres. Wrap a strip of paper around the finger you want to wear it on, mark where it meets, and measure: 54 mm is a size 54. Between sizes, go up.</p>
        <p><strong className="font-medium text-ink">Chains</strong> come in 45, 50 and 55 cm. See the length guide on the jewellery page.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: <p>Write to us at hello@forfaith.com and we will answer within one working day.</p>,
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-20">
      <h1 className="heading text-2xl sm:text-3xl">Help</h1>
      <nav className="mt-6 flex flex-wrap gap-5">
        {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="cap link-u">{s.title}</a>)}
      </nav>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 py-10">
            <h2 className="cap">{s.title}</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-ink-2">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
