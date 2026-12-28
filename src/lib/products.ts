export type Category = "tees" | "hoodies" | "jewellery" | "accessories";

export type Product = {
  slug: string;
  /** Products in the same family are colourways of one piece. */
  family: string;
  title: string;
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
  verse: { text: string; ref: string };
  isNew?: boolean;
  /** Shown but not sold yet: the page offers a waitlist instead of the cart. */
  comingSoon?: boolean;
  /** How much to enlarge the first photo when the item sits small in its frame. */
  zoom?: number;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "tees", label: "T-shirts" },
  { id: "hoodies", label: "Hoodies" },
  { id: "jewellery", label: "Jewellery" },
  { id: "accessories", label: "Accessories" },
];

const APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const CHAIN = ["45 cm", "50 cm", "55 cm"];
const RING = ["48", "50", "52", "54", "56", "58", "60", "62", "64"];
const SOCKS = ["S / 36–39", "M / 40–43", "L / 44–47"];

// Verses are quoted from the King James Version (public domain).
const TEE_DETAILS = ["Heavyweight 260 gsm cotton jersey", "Boxy fit, dropped shoulder", "Enzyme-washed for a soft hand", "Made in Portugal"];
const HOODIE_DETAILS = ["Brushed-back 450 gsm cotton fleece", "Relaxed fit, double-layer hood", "Rib cuffs and hem", "Made in Portugal"];
const goldDetails = (chain: string) => ["Solid 14kt yellow gold", `${chain} chain with lobster clasp`, "Hallmarked", "Gift box included"];

export const PRODUCTS: Product[] = [
  {
    slug: "for-faith-state-tee-vintage-white", family: "state-tee", title: "For Faith State T-Shirt", colour: "Vintage White", swatch: "#f1ede4", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtA/tee_A_02.jpg", "/images/shirtA/tee_A_01.jpg"],
    description: "A heavyweight boxy tee with the FOR FAITH state seal printed at the chest.",
    details: TEE_DETAILS, verse: { text: "Let your light so shine before men, that they may see your good works.", ref: "Matthew 5:16" },
  },
  {
    slug: "for-faith-emblem-tee-white", family: "emblem-tee", title: "For Faith Emblem T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/shirtB/tee_B_02.jpg", "/images/shirtB/tee_B_front_ff.jpg"],
    description: "Three horses running free across the back, with For Faith and a small cross embroidered at the chest.",
    details: TEE_DETAILS, verse: { text: "Be strong and of a good courage; be not afraid.", ref: "Joshua 1:9" },
  },
  {
    slug: "for-faith-essential-tee-vintage-black", family: "essential-tee", title: "For Faith Essential T-Shirt", colour: "Vintage Black", swatch: "#232323", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/shirtC/tee_C_back_forfaith.jpg", "/images/shirtC/tee_C_01.jpg"],
    description: "Washed black, with For Faith in blackletter across the back and a row of six stars beneath. The tee we reach for first.",
    details: TEE_DETAILS, verse: { text: "And the light shineth in darkness; and the darkness comprehended it not.", ref: "John 1:5" },
  },
  {
    slug: "for-faith-blackletter-tee-white", family: "blackletter-tee", title: "For Faith Blackletter T-Shirt", colour: "White", swatch: "#ffffff", category: "tees", price: 4999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/shirtD/tee_D_front_forfaith.jpg", "/images/shirtD/tee_D_model_forfaith.jpg"],
    description: "Clean white, with For Faith in black blackletter across the chest and a row of six stars beneath.",
    details: TEE_DETAILS, verse: { text: "Remember the days of old, consider the years of many generations.", ref: "Deuteronomy 32:7" },
  },
  {
    slug: "for-faith-zip-hoodie-grey", family: "zip-hoodie", title: "For Faith Zip Hoodie", colour: "Grey", swatch: "#7c7671", category: "hoodies", price: 13999, sizeLabel: "Size", sizes: APPAREL, isNew: true,
    images: ["/images/hoodieA/hoodie_A_front_ff.jpg", "/images/hoodieA/hoodie_A_02.jpg"],
    description: "A heavyweight washed zip hoodie with For Faith and a small cross embroidered tone-on-tone at the chest.",
    details: HOODIE_DETAILS, verse: { text: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  },
  {
    slug: "for-faith-zip-hoodie-washed-olive", family: "zip-hoodie", title: "For Faith Zip Hoodie", colour: "Washed Olive", swatch: "#6f6e5c", category: "hoodies", price: 13999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/hoodieC/hoodie_C_01.jpg", "/images/hoodieC/hoodie_C_back_ff.jpg"],
    description: "The zip hoodie in washed olive, with For Faith and a cross embroidered large across the back.",
    details: HOODIE_DETAILS, verse: { text: "They shall mount up with wings as eagles; they shall run, and not be weary.", ref: "Isaiah 40:31" },
  },
  {
    slug: "for-faith-pullover-hoodie-black", family: "pullover-hoodie", title: "For Faith Pullover Hoodie", colour: "Black", swatch: "#111111", category: "hoodies", price: 9999, sizeLabel: "Size", sizes: APPAREL,
    images: ["/images/hoodieB/hoodie_B_01.jpg", "/images/hoodieB/hoodie_B_02.jpg"],
    description: "A clean black pullover hoodie. Nothing loud, everything considered.",
    details: HOODIE_DETAILS, verse: { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
  },
  {
    slug: "for-faith-dove-pendant", family: "dove-pendant", title: "For Faith Dove Pendant", colour: "14kt Gold", swatch: "#d4b06a", category: "jewellery", price: 36000, sizeLabel: "Chain length", sizes: CHAIN, isNew: true,
    images: ["/images/accessoryA/dove-krea-01.jpg", "/images/accessoryA/dove-krea-02.jpg"],
    description: "A dove in flight, carrying a single set stone in its beak. Hand-finished in solid 14kt gold, with engraved feathers that catch the light.",
    details: goldDetails("Rope"), verse: { text: "And he saw the Spirit of God descending like a dove.", ref: "Matthew 3:16" },
  },
  {
    slug: "for-faith-cross-coin-pendant", family: "cross-coin-pendant", title: "For Faith Cross Coin Pendant", colour: "14kt Gold", swatch: "#d4b06a", category: "jewellery", price: 36000, sizeLabel: "Chain length", sizes: CHAIN, isNew: true, comingSoon: true,
    images: ["/images/cross/cross-coin-close.jpg", "/images/cross/cross-coin-pendant-01.jpg"],
    description: "A hand-hammered coin with a raised cross on a fine matte field. On the back, a small FOR FAITH mark and the words LUKE 9:23.",
    details: goldDetails("Wheat"), verse: { text: "If any man will come after me, let him deny himself, and take up his cross daily, and follow me.", ref: "Luke 9:23" },
  },
  {
    slug: "for-faith-cross-signet-ring", family: "cross-signet-ring", title: "For Faith Cross Signet Ring", colour: "14kt Gold", swatch: "#d4b06a", category: "jewellery", price: 26700, sizeLabel: "Ring size", sizes: RING, isNew: true, comingSoon: true,
    images: ["/images/ring/cross-ring-01.jpg", "/images/ring/cross-ring-02.jpg"],
    description: "The cross coin, made to be worn on the hand. A solid signet with the same hammered rim and raised cross, polished band and a matte face that softens with wear.",
    details: ["Solid 14kt yellow gold", "Signet face 14 mm", "Hallmarked", "Gift box included"],
    verse: { text: "Set me as a seal upon thine heart, as a seal upon thine arm.", ref: "Song of Solomon 8:6" },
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
export const inCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const colourways = (p: Product) => PRODUCTS.filter((x) => x.family === p.family);

/** Euro price in the For Faith style: €1.200,00 */
export const eur = (cents: number) => "€" + (cents / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const FREE_SHIPPING_FROM = 15000;
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : 500);
