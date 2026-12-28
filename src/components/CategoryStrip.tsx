import Image from "next/image";
import Link from "next/link";

const TILES = [
  { href: "/shop?c=tees", label: "T-shirts", src: "/images/gallery/tees-v2.jpg", alt: "Two friends talking by a sunlit wall, one in the white For Faith T-shirt", pos: "66% 50%" },
  { href: "/shop?c=hoodies", label: "Hoodies", src: "/images/gallery/hoodies-v2.jpg", alt: "Woman in the washed olive For Faith hoodie looking back on a Lisbon street", pos: "58% 40%" },
  { href: "/shop?c=accessories", label: "Accessories", src: "/images/gallery/accessories-v2.jpg", alt: "Black Faith crew socks on a worn wooden floor", pos: "42% 60%" },
  { href: "/house", label: "The House", src: "/images/gallery/house-v2.jpg", alt: "Old whitewashed house with a cross above the door", pos: "50% 50%" },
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
