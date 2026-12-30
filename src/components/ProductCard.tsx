import Image from "next/image";
import Link from "next/link";
import { colourways, eur, type Product } from "@/lib/products";

/** Photos taken on pure white: multiplied onto the tile so they get the same light grey ground as the others. */
const ON_WHITE = ["for-faith-zip-hoodie-grey", "faith-crew-socks-white", "faith-crew-socks-black"];

export function ProductCard({ p, sizes = "(min-width:1024px) 25vw, (min-width:640px) 50vw, 72vw" }: { p: Product; sizes?: string }) {
  const others = colourways(p);
  return (
    <Link href={`/p/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
        <Image
          src={p.images[0]}
          alt={`${p.title}, ${p.colour}`}
          fill
          sizes={sizes}
          style={p.zoom ? { scale: p.zoom } : undefined}
          className={`object-cover transition duration-500 ${ON_WHITE.includes(p.slug) ? "mix-blend-multiply" : ""} ${p.images[1] ? "group-hover:opacity-0" : "group-hover:scale-[1.03]"}`}
        />
        {p.images[1] && <Image src={p.images[1]} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
        {(p.isNew || p.comingSoon) && (
          <span className={`cap absolute left-3 top-3 text-[0.62rem] ${p.comingSoon ? "bg-white px-2 py-1" : ""}`}>{p.comingSoon ? "Coming soon" : "New"}</span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="cap text-balance leading-snug">{p.title.split(/(T-shirt)/i).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}</p>
          <p className="cap mt-1 text-muted">{p.colour}</p>
        </div>
        <p className="cap shrink-0">{eur(p.price)}</p>
      </div>
      {others.length > 1 && (
        <div className="mt-2 flex gap-1.5" aria-label={`${others.length} colours`}>
          {others.map((o) => (
            <span key={o.slug} className={`h-2.5 w-2.5 rounded-full border ${o.slug === p.slug ? "border-ink" : "border-black/15"}`} style={{ background: o.swatch }} />
          ))}
        </div>
      )}
    </Link>
  );
}
