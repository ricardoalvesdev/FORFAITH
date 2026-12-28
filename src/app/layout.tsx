import type { Metadata } from "next";
import { Geist_Mono, Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { CartDrawer } from "@/components/CartDrawer";
import { CategoryStrip } from "@/components/CategoryStrip";
import { Newsletter } from "@/components/Newsletter";
import { SiteHeader } from "@/components/SiteHeader";

const sans = Hanken_Grotesk({ variable: "--font-sans-ui", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono-ui", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "FOR FAITH: Move with purpose", template: "%s · FOR FAITH" },
  description: "Faith-led clothing and 14kt gold jewellery. Every piece carries a verse. Made in Portugal, shipped across Europe.",
};

const COLUMNS: [string, [string, string][]][] = [
  ["Shop", [["/shop", "Shop all"], ["/shop?c=tees", "T-shirts"], ["/shop?c=hoodies", "Hoodies"], ["/jewellery", "Jewellery"]]],
  ["For Faith", [["/house", "The House"], ["/jewellery#meaning", "The meaning"], ["/house#made", "Made in Portugal"], ["/ambassador", "Ambassador"]]],
  ["Help", [["/help#shipping", "Shipping"], ["/help#returns", "Returns"], ["/help#sizing", "Sizing"], ["/help#contact", "Contact"]]],
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <CartDrawer />
          <CategoryStrip />

          {/* Same layout and styling as the Pressroom footer, in For Faith's words. */}
          <footer className="bg-ink text-white">
            <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-12 pt-20 sm:px-8 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
              <div>
                <p className="text-2xl font-medium tracking-tight">A verse, every week.</p>
                <p className="mt-2 max-w-sm text-sm text-white/60">New pieces, limited runs and a word to carry with you. No spam, unsubscribe any time.</p>
                <div className="mt-6"><Newsletter variant="box" cta="Subscribe" /></div>
              </div>
              {COLUMNS.map(([title, links]) => (
                <div key={title}>
                  <p className="font-[family-name:var(--font-mono-ui)] text-[0.7rem] uppercase tracking-[0.04em] text-white/45">{title}</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {links.map(([href, label]) => (
                      <li key={label}><Link href={href} className="text-white/80 transition-colors hover:text-white">{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mx-auto max-w-[1400px] overflow-hidden px-5 sm:px-8">
              <p className="select-none whitespace-nowrap text-[17vw] font-semibold lowercase leading-[0.8] tracking-[-0.04em] text-white/[0.06] sm:text-[15vw] lg:text-[13rem]" aria-hidden>for faith.</p>
            </div>
            <div className="border-t border-white/10">
              <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-5 font-[family-name:var(--font-mono-ui)] text-[0.7rem] uppercase tracking-[0.04em] text-white/45 sm:px-8">
                <p>Made in Portugal · EU shipping · © 2026 For Faith</p>
                <p>Draft: payments simulated</p>
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
