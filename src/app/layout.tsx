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
            <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
              <div>
                <p className="text-2xl font-medium tracking-tight">Stay close</p>
                <p className="mt-2 max-w-sm text-sm text-white/60">One verse a week, and first word on new pieces. Leave whenever you like.</p>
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
            <div className="border-t border-white/10">
              <div className="mx-auto grid max-w-[1400px] items-center justify-items-center gap-4 px-5 py-8 text-center font-[family-name:var(--font-mono-ui)] text-[0.7rem] uppercase tracking-[0.04em] text-white/45 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:py-6">
                <Link href="/" className="wordmark font-[family-name:var(--font-sans-ui)] text-[18px] text-white lg:order-2" aria-label="For Faith home">For Faith</Link>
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
