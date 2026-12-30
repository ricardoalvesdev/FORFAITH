export type Category = "tees" | "hoodies" | "accessories";

export type Product = {
  slug: string;
  /** Products in the same family are colourways of one piece. */
  family: string;
  title: string;
  /** Heading on the product page, when it differs from the name on cards and in the cart. */
  pageTitle?: string;
  /** Smaller line under the heading on the product page. */
  subtitle?: string;
  colour: string;
  swatch: string;
  category: Category;
  /** Cents. */
  price: number;
  sizeLabel: string;
  sizes: string[];
  images: string[];
  description: string;
  details: string[];
  /** What it is made of, shown in its own section on the product page. */
  fabric?: string[];
  verse: { text: string; ref: string };
  isNew?: boolean;
  /** Set to false for a piece that is made elsewhere, so its page does not claim otherwise. */
  madeInPortugal?: boolean;
  /** Shown but not sold yet: the page offers a waitlist instead of the cart. */
  comingSoon?: boolean;
  /** How much to enlarge the first photo when the item sits small in its frame. */
  zoom?: number;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "tees", label: "T-shirts" },
  { id: "hoodies", label: "Hoodies" },
  { id: "accessories", label: "Accessories" },
];

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const SOCKS = ["S / 36–39", "M / 40–43", "L / 44–47"];

// Verses are quoted from the King James Version (public domain).
const TEE_DETAILS = ["Heavyweight, 260 gsm", "Boxy fit, dropped shoulder", "Made in Portugal"];
const TEE_FABRIC = ["Single jersey", "100% cotton, organic open-end carded", "Fabric washed"];
const HOODIE_DETAILS = ["Brushed-back 450 gsm cotton fleece", "Relaxed fit, double-layer hood", "Rib cuffs and hem", "Made in Portugal"];
const CAP_DETAILS = ["Cotton twill", "Raised blackletter embroidery", "Curved brim", "One size, adjustable"];

export const PRODUCTS: Product[] = [
  {
    slug: "god-is-great-back-print-tee-black", family: "god-is-great-back-tee", title: "God Is Great Back Print T-Shirt", pageTitle: "God Is Great", subtitle: "100% Organic Cotton T-Shirt", colour: "Black", swatch: "#111111", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "model-back", "portrait", "close", "flat-back", "flat-front"].map((v) => `/images/shirtH/black-v2-${v}.jpg`),
    description: "God Is Great, stacked large across the back in cream. A small For Faith at the chest.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Great is our Lord, and of great power: his understanding is infinite.", ref: "Psalm 147:5" },
  },
  {
    slug: "god-is-great-back-print-tee-white", family: "god-is-great-back-tee", title: "God Is Great Back Print T-Shirt", pageTitle: "God Is Great", subtitle: "100% Organic Cotton T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "model-back", "portrait", "close", "flat-back", "flat-front"].map((v) => `/images/shirtH/white-v2-${v}.jpg`),
    description: "God Is Great, stacked large across the back in black. A small For Faith at the chest.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "For thou art great, and doest wondrous things: thou art God alone.", ref: "Psalm 86:10" },
  },
  {
    slug: "lamb-of-god-tee-grey", family: "lamb-tee", title: "Lamb of God T-Shirt", colour: "Heather Grey", swatch: "#b9b9b7", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "model", "close", "flat", "front", "back"].map((v) => `/images/shirtI/lamb-v2-${v}.jpg`),
    description: "The Lamb of God carrying a banner, set in an oval landscape under rays of light. Drawn like a woodcut and printed in deep red.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Behold the Lamb of God, which taketh away the sin of the world.", ref: "John 1:29" },
  },
  {
    slug: "for-faith-wordmark-tee-white-black", family: "wordmark-tee", title: "For Faith Wordmark T-Shirt", colour: "White / Black", swatch: "#111111", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "portrait", "close", "flat", "front", "back"].map((v) => `/images/shirtF/black-v2-${v}.jpg`),
    description: "A clean white tee with a small For Faith at the chest, in black.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Watch ye, stand fast in the faith, quit you like men, be strong.", ref: "1 Corinthians 16:13" },
  },
  {
    slug: "for-faith-wordmark-tee-white-red", family: "wordmark-tee", title: "For Faith Wordmark T-Shirt", colour: "White / Red", swatch: "#b01c24", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "portrait", "close", "flat", "front", "back"].map((v) => `/images/shirtF/red-v2-${v}.jpg`),
    description: "A clean white tee with a small For Faith at the chest, in deep red.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Now faith is the substance of things hoped for, the evidence of things not seen.", ref: "Hebrews 11:1" },
  },
  {
    slug: "piazza-navona-tee-white", family: "piazza-navona-tee", title: "Piazza Navona T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["profile-hands", "model-back", "portrait", "close", "flat-back", "flat-front"].map((v) => `/images/shirtJ/sketch-${v}.jpg`),
    description: "A loose ink sketch of the church on Piazza Navona after dark, printed large across the back. A small For Faith at the chest.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "And the light shineth in darkness; and the darkness comprehended it not.", ref: "John 1:5" },
  },
  {
    slug: "for-faith-state-tee-vintage-white", family: "state-tee", title: "For Faith State T-Shirt", colour: "Vintage White", swatch: "#f1ede4", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtA/tee_A_02.jpg", "/images/shirtA/tee_A_01.jpg"],
    description: "A heavyweight boxy tee with the FOR FAITH state seal printed at the chest.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Let your light so shine before men, that they may see your good works.", ref: "Matthew 5:16" },
  },
  {
    slug: "for-faith-emblem-tee-white", family: "emblem-tee", title: "For Faith Emblem T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtB/tee_B_02.jpg", "/images/shirtB/tee_B_front_ff.jpg"],
    description: "Three horses running free across the back, with For Faith and a small cross embroidered at the chest.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Be strong and of a good courage; be not afraid.", ref: "Joshua 1:9" },
  },
  {
    slug: "for-faith-essential-tee-vintage-black", family: "essential-tee", title: "For Faith Essential T-Shirt", colour: "Vintage Black", swatch: "#232323", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtC/tee_C_back_forfaith.jpg", "/images/shirtC/tee_C_01.jpg"],
    description: "Washed black, with For Faith in blackletter across the back and a row of six stars beneath. The tee we reach for first.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "And the light shineth in darkness; and the darkness comprehended it not.", ref: "John 1:5" },
  },
  {
    slug: "for-faith-blackletter-tee-white", family: "blackletter-tee", title: "For Faith Blackletter T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtD/tee_D_front_forfaith.jpg", "/images/shirtD/tee_D_model_forfaith.jpg"],
    description: "Clean white, with For Faith in black blackletter across the chest and a row of six stars beneath.",
    details: TEE_DETAILS, fabric: TEE_FABRIC, verse: { text: "Remember the days of old, consider the years of many generations.", ref: "Deuteronomy 32:7" },
  },
  {
    slug: "for-faith-zip-hoodie-grey", family: "zip-hoodie", title: "For Faith Zip Hoodie", colour: "Grey", swatch: "#7c7671", category: "hoodies", price: 13999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/hoodieA/hoodie_A_front_plain.jpg", "/images/hoodieA/hoodie_A_02.jpg"],
    description: "A heavyweight washed zip hoodie with For Faith embroidered tone-on-tone at the chest.",
    details: HOODIE_DETAILS, verse: { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  },
  {
    slug: "for-faith-zip-hoodie-washed-olive", family: "zip-hoodie", title: "For Faith Zip Hoodie", colour: "Washed Olive", swatch: "#6f6e5c", category: "hoodies", price: 13999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/hoodieC/hoodie_C_01.jpg", "/images/hoodieC/hoodie_C_back_plain.jpg"],
    description: "The zip hoodie in washed olive, with For Faith embroidered large across the back.",
    details: HOODIE_DETAILS, verse: { text: "They shall mount up with wings as eagles; they shall run, and not be weary.", ref: "Isaiah 40:31" },
  },
  {
    slug: "for-faith-pullover-hoodie-black", family: "pullover-hoodie", title: "For Faith Pullover Hoodie", colour: "Black", swatch: "#111111", category: "hoodies", price: 9999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/hoodieB/hoodie_B_01.jpg", "/images/hoodieB/hoodie_B_02.jpg"],
    description: "A clean black pullover hoodie. Nothing loud, everything considered.",
    details: HOODIE_DETAILS, verse: { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
  },
  {
    slug: "faith-cap-beige", family: "faith-cap", title: "Faith Cap", colour: "Beige", swatch: "#cbb393", category: "accessories", price: 2999, sizeLabel: "Size", sizes: ["One size"], isNew: true,
    images: ["/images/capFaith/cap_beige_centred.jpg", "/images/capFaith/cap_beige_model.jpg"],
    description: "A soft washed cap with one word on the front: Faith, embroidered in black blackletter.",
    details: CAP_DETAILS, verse: { text: "For we walk by faith, not by sight.", ref: "2 Corinthians 5:7" },
  },
  {
    slug: "faith-cap-washed-black", family: "faith-cap", title: "Faith Cap", colour: "Washed Black", swatch: "#4b4a47", category: "accessories", price: 2999, sizeLabel: "Size", sizes: ["One size"], isNew: true,
    images: ["/images/capFaith/cap_washed_black_centred.jpg", "/images/capFaith/cap_washed_black_model.jpg"],
    description: "The Faith cap in washed black, with the word embroidered in off-white blackletter.",
    details: CAP_DETAILS, verse: { text: "Now faith is the substance of things hoped for, the evidence of things not seen.", ref: "Hebrews 11:1" },
  },
  {
    slug: "faith-cap-black", family: "faith-cap", title: "Faith Cap", colour: "Black", swatch: "#111111", category: "accessories", price: 2999, sizeLabel: "Size", sizes: ["One size"], isNew: true,
    images: ["/images/capFaith/cap_black_centred.jpg", "/images/capFaith/cap_black_model.jpg"],
    description: "The Faith cap in deep black, with the word embroidered in off-white blackletter.",
    details: CAP_DETAILS, verse: { text: "Watch ye, stand fast in the faith, quit you like men, be strong.", ref: "1 Corinthians 16:13" },
  },
  {
    slug: "faith-beanie-navy", family: "faith-beanie", title: "Faith Beanie", subtitle: "Organic Cotton Rib Knit", colour: "French Navy", swatch: "#1f2a44", category: "accessories", price: 2999, sizeLabel: "Size", sizes: ["One size"], isNew: true, madeInPortugal: false,
    images: ["/images/beanie/beanie_navy_product.jpg", "/images/beanie/beanie_navy_model.jpg", "/images/beanie/beanie_navy_back.jpg"],
    description: "A fisherman beanie in ribbed navy cotton, with Faith embroidered in off-white blackletter on the folded brim.",
    details: ["Double-folded brim", "Medium fit, one size"], fabric: ["2x2 rib", "93% organic cotton, 6% recycled polyamide, 1% elastane", "Fabric washed"], verse: { text: "Thou hast covered my head in the day of battle.", ref: "Psalm 140:7" },
  },
  {
    slug: "psalm-shopping-bag-teal", family: "psalm-bag", title: "Psalm Shopping Bag", subtitle: "Heavy Recycled Cotton Canvas", colour: "Deep Teal", swatch: "#1d4157", category: "accessories", price: 3999, sizeLabel: "Size", sizes: ["One size"], isNew: true, madeInPortugal: false,
    images: ["/images/shopper/shopper-teal-product.jpg", "/images/shopper/shopper-teal-model.jpg", "/images/shopper/shopper-teal-full.jpg"],
    description: "A roomy canvas shopping bag in deep teal, printed with Psalm 23:1 in off-white.",
    details: ["Long and short handles", "Hidden snap closure", "Internal pocket"], fabric: ["400 gsm canvas", "100% recycled cotton", "Fabric washed"], verse: { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  },
  {
    slug: "faith-crew-socks-white", family: "crew-socks", title: "Faith Crew Socks", colour: "White", swatch: "#ffffff", category: "accessories", price: 1999, sizeLabel: "Size", sizes: SOCKS,
    images: ["/images/accessoryC/acc_C_01.jpg"],
    description: "Ribbed cotton crew socks with \"faith\" knitted down the leg.",
    details: ["Combed cotton blend", "Cushioned sole", "Made in Portugal"], verse: { text: "Thy word is a lamp unto my feet, and a light unto my path.", ref: "Psalm 119:105" },
  },
  {
    slug: "faith-crew-socks-black", family: "crew-socks", title: "Faith Crew Socks", colour: "Black", swatch: "#111111", category: "accessories", price: 1999, sizeLabel: "Size", sizes: SOCKS,
    images: ["/images/accessoryD/acc_D_01.jpg"],
    description: "Ribbed cotton crew socks with \"faith\" knitted down the leg.",
    details: ["Combed cotton blend", "Cushioned sole", "Made in Portugal"], verse: { text: "Thy word is a lamp unto my feet, and a light unto my path.", ref: "Psalm 119:105" },
  },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
/** The two lines at the top of a product page: the name, then what it is. */
export function pageHeading(p: Product) {
  if (p.subtitle) return { name: p.pageTitle ?? p.title, kind: p.subtitle };
  if (p.category === "tees") return { name: p.title.replace(/ T-Shirt$/, ""), kind: p.fabric?.some((f) => f.includes("organic")) ? "100% Organic Cotton T-Shirt" : "Cotton T-Shirt" };
  if (p.category === "hoodies") return { name: p.title, kind: "Heavyweight Cotton Fleece" };
  return { name: p.title, kind: p.title.includes("Cap") ? "Embroidered Cotton Twill" : "Combed Cotton Blend" };
}
export const inCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const colourways = (p: Product) => PRODUCTS.filter((x) => x.family === p.family);

/** Euro price in the For Faith style: €1.200,00 */
export const eur = (cents: number) => "€" + (cents / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Advertised as €150. Prices end in .99, so an order that rounds to €150 (three T-shirts, €149,97) counts too. */
export const FREE_SHIPPING_FROM = 14950;
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : 500);
