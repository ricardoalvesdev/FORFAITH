import Image from "next/image";
import Link from "next/link";

const TILES = [
  { href: "/shop?c=tees", label: "T-shirts", src: "/images/gallery/tees.jpg", alt: "Man in a stone cloister wearing the black For Faith tee, seen from behind", pos: "50% 62%" },
  { href: "/shop?c=hoodies", label: "Hoodies", src: "/images/gallery/hoodies.jpg", alt: "The olive For Faith hoodie worn on an Atlantic dune at dusk, seen from behind", pos: "50% 45%" },
  { href: "/shop?c=accessories", label: "Accessories", src: "/images/gallery/accessories.jpg", alt: "Black Faith crew socks on worn granite steps", pos: "50% 45%" },
  { href: "/house", label: "The House", src: "/images/AboutUs/valley.jpg", alt: "The Douro valley in the north of Portugal", pos: "50% 50%" },
];

/** Edge-to-edge row of photo links that sits directly on top of the footer. */
export function CategoryStrip() {
  return (
    <nav aria-label="Explore For Faith" className="mt-32 grid grid-cols-2 lg:grid-cols-4">
      {TILES.map(({ href, label, src, alt, pos }) => (
        <Link key={href} href={href} className="group relative block aspect-square overflow-hidden bg-ink sm:aspect-[3/2]">
          <Image src={src} alt={alt} fill sizes="(min-width:1024px) 25vw, 50vw" style={{ objectPosition: pos }} className="img-zoom object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden />
          <span className="cap absolute bottom-4 left-4 text-white sm:bottom-5 sm:left-5">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
