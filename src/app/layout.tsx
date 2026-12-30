import type { Metadata } from "next";
import { Geist_Mono, Hanken_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { CartDrawer } from "@/components/CartDrawer";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Newsletter } from "@/components/Newsletter";
import { SiteHeader } from "@/components/SiteHeader";
import { WelcomePopup } from "@/components/WelcomePopup";
import { FEATURES } from "@/lib/offers";

const sans = Hanken_Grotesk({ variable: "--font-sans-ui", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono-ui", subsets: ["latin"] });

export const metadata: Metadata = {
  // Shared links need full addresses for their pictures.
  metadataBase: new URL("https://forfaith.vercel.app"),
  title: { default: "FOR FAITH: Move with purpose", template: "%s · FOR FAITH" },
  description: "Faith-led clothing. Every piece carries a verse. Made in Portugal, shipped across Europe.",
};

const COLUMNS: [string, [string, string][]][] = [
  ["Shop", [["/shop", "Shop all"], ["/shop?c=tees", "T-shirts"], ["/shop?c=hoodies", "Hoodies"], ["/shop?c=accessories", "Accessories"]]],
  ["For Faith", [["/house", "The House"], ["/house#made", "Made in Portugal"], ["/ambassador", "Ambassador"], ["/sustainability", "Sustainability"], ...(FEATURES.rewards ? [["/rewards", "Rewards"] as [string, string]] : [])]],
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
          {FEATURES.welcomePopup && <WelcomePopup />}
          {FEATURES.music && <MusicPlayer />}

          {/* Links and newsletter, then a thin bar with the name in the middle. */}
          <footer className="mt-32 bg-ink text-white">
            <div className="mx-auto grid max-w-[1400px] px-6 pb-10 pt-14 sm:px-8 md:grid-cols-3 md:gap-12 md:pb-20 md:pt-20 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
              <div className="md:col-span-3 lg:col-span-1">
                <p className="text-2xl font-medium tracking-tight">Stay close</p>
                <p className="mt-2 max-w-sm text-balance text-[15px] leading-relaxed text-white/60 md:text-sm">One verse a week, and first word on new pieces. Leave whenever you like.</p>
                <div className="mt-6"><Newsletter variant="box" cta="Subscribe" /></div>
              </div>
              {/* Phones: each list folds behind its title, so the footer stays short. */}
              <div className="mt-12 border-b border-white/15 md:hidden">
                {COLUMNS.map(([title, links]) => (
                  <details key={title} className="group border-t border-white/15">
                    <summary className="cap flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                      {title} <span aria-hidden className="text-xl font-light leading-none text-white/60 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <ul className="-mt-1 pb-4 text-[15px]">
                      {links.map(([href, label]) => (
                        <li key={label}><Link href={href} className="block py-2.5 text-white/75">{label}</Link></li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
              {COLUMNS.map(([title, links]) => (
                <div key={title} className="max-md:hidden">
                  <p className="font-[family-name:var(--font-mono-ui)] text-[0.7rem] uppercase tracking-[0.04em] text-white/45">{title}</p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {links.map(([href, label]) => (
                      <li key={label}><Link href={href} className="text-white/80 transition-colors hover:text-white">{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="border-white/10 md:border-t">
              <div className="mx-auto grid max-w-[1400px] items-center justify-items-center gap-4 px-6 pb-28 pt-6 text-center font-[family-name:var(--font-mono-ui)] text-[0.7rem] uppercase tracking-[0.04em] text-white/45 max-md:gap-3 max-md:font-[family-name:var(--font-sans-ui)] sm:px-8 md:pt-8 lg:grid-cols-[1fr_auto_1fr] lg:py-6">
                <Link href="/" className="wordmark font-[family-name:var(--font-sans-ui)] text-[18px] text-white max-md:mb-3 max-md:text-[26px] lg:order-2" aria-label="For Faith home">For Faith</Link>
                <p className="lg:order-1 lg:justify-self-start">Made in Portugal · EU shipping · <span className="whitespace-nowrap">© 2026 For Faith</span></p>
                <p className="lg:order-3 lg:justify-self-end">Draft: payments simulated</p>
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
