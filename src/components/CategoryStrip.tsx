import Image from "next/image";
import Link from "next/link";

const TILES = [
  { href: "/shop?c=tees", label: "T-shirts", src: "/images/gallery/tees-v3.jpg", alt: "Man in the white For Faith T-shirt on old stone steps in low sun", pos: "56% 40%" },
  { href: "/shop?c=hoodies", label: "Hoodies", src: "/images/gallery/hoodies-v3.jpg", alt: "Woman in the washed olive For Faith hoodie looking out over a mountain lake", pos: "50% 30%" },
  { href: "/shop?c=accessories", label: "Accessories", src: "/images/gallery/accessories-v3.jpg", alt: "Worn leather Bible on a wooden pew in a beam of light", pos: "48% 60%" },
  { href: "/house", label: "The House", src: "/images/gallery/house-v3.jpg", alt: "Stone chapel above a misty lake as the sun breaks over the ridge", pos: "52% 50%" },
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
