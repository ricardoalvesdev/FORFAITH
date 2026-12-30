import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cartEmails } from "@/lib/emails";

export const metadata: Metadata = { title: "Drafts to approve", robots: { index: false } };

const GROUPS: { title: string; items: { name: string; what: string; needs: string; href: string; link: string }[] }[] = [
  {
    title: "Orders",
    items: [
      { name: "Free-shipping bar", what: "Fills up to €150 in the cart and at checkout, and turns gold when shipping is free.", needs: "Nothing. Ready to publish.", href: "/p/god-is-great-back-print-tee-black", link: "Add a T-shirt to see it" },
      { name: "Caps and socks beside the order", what: "One-tap extras in the cart and at checkout. Pieces already in the cart are not offered again.", needs: "Nothing. Ready to publish.", href: "/checkout", link: "See checkout" },
    ],
  },
  {
    title: "Brand",
    items: [
      { name: "Lifestyle photos", what: "Two photos in The House: the kitchen table and friends on the chapel steps.", needs: "Generated images. Swap for a real shoot when you have one.", href: "/house", link: "See The House" },
      { name: "Brand story", what: "The House, rewritten as a full story from verse to doorstep.", needs: "Your own story: who started For Faith, when and why.", href: "/house", link: "Read the page" },
      { name: "Packaging and unboxing", what: "Black box, tissue and verse card, with an unboxing clip. Switched off on the site for now. Prototype and printer files are ready.", needs: "A sample from a printer. Publish only when orders arrive like this.", href: "/drafts/packaging", link: "Open the prototype" },
    ],
  },
  {
    title: "Retention",
    items: [
      { name: "First-order popup", what: "10% off for an email, after 12 seconds, once every 30 days. Code WELCOME10 works at checkout.", needs: "An email service to store addresses, and a check that it is a first order.", href: "/?welcome", link: "Open the popup" },
      { name: "Points", what: "1 point per €1, and 100 points take €5 off: about 5% back.", needs: "Customer accounts and your OK on the numbers.", href: "/rewards", link: "See the page" },
      { name: "Cart emails", what: "Three reminders: 1 hour, 1 day and 3 days. The last has 10% off with BACK10.", needs: "An email service and a real checkout that saves the address.", href: "#emails", link: "See them below" },
    ],
  },
];

/** Everything waiting for approval, on one page. Only on the preview: the published site answers 404. */
export default function DraftsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const emails = cartEmails("", [{ slug: "god-is-great-back-print-tee-black", size: "M" }, { slug: "faith-cap-beige", size: "One size" }]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-6">
      <p className="cap text-muted">Preview only</p>
      <h1 className="heading mt-4 text-3xl sm:text-4xl">Drafts to approve</h1>
      {GROUPS.map((g) => (
        <section key={g.title} className="mt-14">
          <h2 className="cap border-b border-ink pb-3">{g.title}</h2>
          <ul className="divide-y divide-line">
            {g.items.map((i) => (
              <li key={i.name} className="grid gap-2 py-6 md:grid-cols-[1.1fr_2fr_1.7fr_1fr] md:gap-8">
                <h3 className="font-semibold">{i.name}</h3>
                <p className="leading-relaxed text-ink-2">{i.what}</p>
                <p className="leading-relaxed text-ink-2"><span className="text-ink">Before it goes live:</span> {i.needs}</p>
                {i.href.includes("?") || i.href.startsWith("#") ? <a href={i.href} className="cap link-u">{i.link}</a> : <Link href={i.href} className="cap link-u">{i.link}</Link>}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section id="emails" className="scroll-mt-20 pt-20">
        <h2 className="heading text-2xl">Cart emails</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {emails.map((m) => (
            <article key={m.id}>
              <p className="cap text-muted">{m.when}</p>
              <h3 className="mt-2 text-lg font-semibold">{m.subject}</h3>
              <p className="text-ink-2">{m.preview}</p>
              <iframe title={m.subject} srcDoc={m.html} sandbox="allow-same-origin" className="mt-4 h-[900px] w-full border border-line" />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
