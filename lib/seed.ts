import type { Collection, Product, Review, SiteSettings } from "./types";

const now = new Date().toISOString();
const P = "/products"; // public/products

type SeedInput = Pick<
  Product,
  | "name"
  | "slug"
  | "price"
  | "compare_at_price"
  | "category"
  | "is_featured"
  | "is_best_seller"
  | "in_stock"
  | "description"
> & { images: string[] };

const raw: SeedInput[] = [
  // ----------------------------------------------------------------- RINGS
  {
    name: "Butterfly Magic",
    slug: "butterfly-magic",
    price: 3499,
    compare_at_price: 4000,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A pearl-and-pink-sapphire butterfly ring that catches the light from every angle. Adjustable band.",
    images: [
      `${P}/05C58F57-E24B-4CD6-9F52-3269C4C97E74.jpg.jpeg`,
      `${P}/05C58F57-E24B-4CD6-9F52-3269C4C97E74.jpg_1.jpeg`,
      `${P}/05C58F57-E24B-4CD6-9F52-3269C4C97E74.jpg_2.jpeg`,
      `${P}/05C58F57-E24B-4CD6-9F52-3269C4C97E74.jpg_3.jpeg`,
    ],
  },
  {
    name: "Mystic Wings",
    slug: "mystic-wings",
    price: 3499,
    compare_at_price: 4200,
    category: "rings",
    is_featured: false,
    is_best_seller: true,
    in_stock: true,
    description:
      "Opal-winged butterfly ring framed in pavé crystals — ethereal and weightless on the hand.",
    images: [
      `${P}/72225891-138B-4096-8C2F-384D5078855B.jpg.jpeg`,
      `${P}/72225891-138B-4096-8C2F-384D5078855B.jpg_1.jpeg`,
      `${P}/72225891-138B-4096-8C2F-384D5078855B.jpg_2.jpeg`,
    ],
  },
  {
    name: "The Sunshine",
    slug: "the-sunshine",
    price: 5000,
    compare_at_price: null,
    category: "rings",
    is_featured: true,
    is_best_seller: false,
    in_stock: false,
    description:
      "A radiant heart-cut solitaire in gold and silver tones. A statement of pure light.",
    images: [
      `${P}/05ff0a02-5557-4562-9edd-cf5c1400a26e.jpg.jpeg`,
      `${P}/05ff0a02-5557-4562-9edd-cf5c1400a26e.jpg_1.jpeg`,
    ],
  },
  {
    name: "Céleste Infini",
    slug: "celeste-infini",
    price: 3350,
    compare_at_price: 4000,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A halo solitaire set against regal velvet — an infinity-inspired celestial piece for the dreamer in you.",
    images: [
      `${P}/09f11cb4-0bdd-499a-9d20-09f0a9f3db0d.jpg.jpeg`,
      `${P}/09f11cb4-0bdd-499a-9d20-09f0a9f3db0d.jpg_1.jpeg`,
    ],
  },
  {
    name: "Twilight",
    slug: "twilight",
    price: 3250,
    compare_at_price: 4699,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A stunning halo ring inspired by the golden hour. Perfect for everyday elegance.",
    images: [
      `${P}/3d9e1b9d-fd4a-4a57-8bc2-a1c6f2ad4695.jpg.jpeg`,
      `${P}/3d9e1b9d-fd4a-4a57-8bc2-a1c6f2ad4695.jpg_1.jpeg`,
    ],
  },
  {
    name: "Snow Lotus",
    slug: "snow-lotus",
    price: 3300,
    compare_at_price: 3900,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "A floral halo cradles a brilliant round stone on a fine pavé band. Delicate and luminous.",
    images: [
      `${P}/22DCCE80-2008-40F1-81C9-3908BA2C75F0.jpg.jpeg`,
      `${P}/22DCCE80-2008-40F1-81C9-3908BA2C75F0.jpg_1.jpeg`,
      `${P}/22DCCE80-2008-40F1-81C9-3908BA2C75F0.jpg_2.jpeg`,
    ],
  },
  {
    name: "Eternal Halo",
    slug: "eternal-halo",
    price: 3400,
    compare_at_price: 4100,
    category: "rings",
    is_featured: true,
    is_best_seller: false,
    in_stock: true,
    description:
      "A round halo solitaire on a twisted infinity band — timeless, brilliant, made to be worn forever.",
    images: [
      `${P}/7b4c8893-bd99-4725-9ae8-080a05ed3369.jpg.jpeg`,
      `${P}/7b4c8893-bd99-4725-9ae8-080a05ed3369.jpg_1.jpeg`,
      `${P}/7b4c8893-bd99-4725-9ae8-080a05ed3369.jpg_2.jpeg`,
      `${P}/7b4c8893-bd99-4725-9ae8-080a05ed3369.jpg_3.jpeg`,
    ],
  },
  {
    name: "Blossom",
    slug: "blossom",
    price: 3300,
    compare_at_price: 3800,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "A flower-halo solitaire that blooms on the finger. Adjustable sterling band.",
    images: [
      `${P}/IMG_2320.jpg.jpeg`,
      `${P}/IMG_2320.jpg_1.jpeg`,
      `${P}/IMG_2320.jpg_2.jpeg`,
      `${P}/IMG_2320.jpg_3.jpeg`,
    ],
  },
  {
    name: "Stars Never Lie",
    slug: "stars-never-lie",
    price: 3300,
    compare_at_price: 3600,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A crossover halo ring that sparkles like a constellation. Because the stars never lie.",
    images: [
      `${P}/B023ED40-2CC8-485D-BF02-261818A3B755.jpg.jpeg`,
      `${P}/B023ED40-2CC8-485D-BF02-261818A3B755.jpg_1.jpeg`,
    ],
  },
  {
    name: "Rosé Eternity",
    slug: "rose-eternity",
    price: 3600,
    compare_at_price: 4500,
    category: "rings",
    is_featured: true,
    is_best_seller: false,
    in_stock: true,
    description:
      "An oval halo crowning crossover bands of pink baguettes in warm gold. Romance, stacked.",
    images: [
      `${P}/8D5920BA-9C4E-43A3-9E72-9EAE984D9D08.jpg.jpeg`,
      `${P}/8D5920BA-9C4E-43A3-9E72-9EAE984D9D08.jpg_1.jpeg`,
      `${P}/8D5920BA-9C4E-43A3-9E72-9EAE984D9D08.jpg_2.jpeg`,
      `${P}/8D5920BA-9C4E-43A3-9E72-9EAE984D9D08.jpg_3.jpeg`,
    ],
  },
  {
    name: "Rose Gold Embrace",
    slug: "rose-gold-embrace",
    price: 3550,
    compare_at_price: 4400,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "Soft rose-gold bands wrap around an oval halo centre. A gentle, modern embrace.",
    images: [
      `${P}/D3BE8871-D52E-4E42-9E35-89C1D610B849.jpg.jpeg`,
      `${P}/D3BE8871-D52E-4E42-9E35-89C1D610B849.jpg_1.jpeg`,
      `${P}/D3BE8871-D52E-4E42-9E35-89C1D610B849.jpg_2.jpeg`,
      `${P}/D3BE8871-D52E-4E42-9E35-89C1D610B849.jpg_3.jpeg`,
    ],
  },
  {
    name: "Rose Quartz",
    slug: "rose-quartz",
    price: 3150,
    compare_at_price: 3999,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A delicate heart-shaped rose quartz ring, radiating love and grace. Adjustable band.",
    images: [
      `${P}/b2925e8d-08de-4d09-8e64-f98c2d7df422.jpg.jpeg`,
      `${P}/b2925e8d-08de-4d09-8e64-f98c2d7df422.jpg_1.jpeg`,
      `${P}/b2925e8d-08de-4d09-8e64-f98c2d7df422.jpg_2.jpeg`,
      `${P}/b2925e8d-08de-4d09-8e64-f98c2d7df422.jpg_3.jpeg`,
    ],
  },
  {
    name: "Pink Heart Halo",
    slug: "pink-heart-halo",
    price: 3150,
    compare_at_price: 3700,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "A pink heart centre wrapped in a sparkling halo on a pavé band. Sweet and timeless.",
    images: [
      `${P}/fc0fef18-4a82-4c05-b0e3-575f23b9944a.jpg.jpeg`,
      `${P}/fc0fef18-4a82-4c05-b0e3-575f23b9944a.jpg_1.jpeg`,
      `${P}/fc0fef18-4a82-4c05-b0e3-575f23b9944a.jpg_2.jpeg`,
      `${P}/fc0fef18-4a82-4c05-b0e3-575f23b9944a.jpg_3.jpeg`,
    ],
  },
  {
    name: "Lunar Cat's Claw",
    slug: "lunar-cats-claw",
    price: 3100,
    compare_at_price: 3699,
    category: "rings",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "The Moon & The Meadow — a pink paw-print ring for the animal lover. Adjustable silver band.",
    images: [
      `${P}/IMG_2429.jpg.jpeg`,
      `${P}/IMG_2429.jpg_1.jpeg`,
      `${P}/IMG_2429.jpg_2.jpeg`,
    ],
  },
  {
    name: "Lunar Cat's Claw — Rose",
    slug: "lunar-cats-claw-rose",
    price: 3100,
    compare_at_price: 3699,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "The rose-gold edition of our beloved paw-print ring. Playful, dainty, adjustable.",
    images: [
      `${P}/IMG_2430.jpg.jpeg`,
      `${P}/IMG_2430.jpg_1.jpeg`,
    ],
  },
  {
    name: "Étoile Marquise",
    slug: "etoile-marquise",
    price: 3400,
    compare_at_price: 4200,
    category: "rings",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "A marquise centre flanked by pear-cut side stones in warm gold. Elongating and elegant.",
    images: [
      `${P}/IMG_2322.jpg.jpeg`,
      `${P}/IMG_2322.jpg_1.jpeg`,
      `${P}/IMG_2322.jpg_2.jpeg`,
      `${P}/IMG_2322.jpg_3.jpeg`,
    ],
  },
  {
    name: "Swiftie",
    slug: "swiftie",
    price: 3200,
    compare_at_price: null,
    category: "rings",
    is_featured: true,
    is_best_seller: false,
    in_stock: true,
    description:
      "A dainty gold cluster ring for the everyday romantic. Layer it or wear it solo.",
    images: [
      `${P}/IMG_7204.png`,
      `${P}/IMG_7208.png`,
      `${P}/IMG_7208_1.png`,
      `${P}/IMG_7208_2.png`,
    ],
  },

  // ------------------------------------------------------------- NECKLACES
  {
    name: "The Moonbow Muse",
    slug: "the-moonbow-muse",
    price: 8500,
    compare_at_price: 11000,
    category: "necklaces",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "Our signature diamond-fringe necklace — a cascade of pear-cut stones that frames the collarbone in light.",
    images: [
      `${P}/50B7C7AE-2ECD-4231-83F6-B978525EC927.jpg.jpeg`,
      `${P}/50B7C7AE-2ECD-4231-83F6-B978525EC927.jpg_1.jpeg`,
    ],
  },
  {
    name: "Emerald Empress",
    slug: "emerald-empress",
    price: 9500,
    compare_at_price: 12500,
    category: "necklaces",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "Emerald-green drops suspended from a diamond collar, paired with matching earrings. Regal and unforgettable.",
    images: [
      `${P}/30DB7BB8-4299-485C-A6D5-1705060E0848.jpg.jpeg`,
      `${P}/30DB7BB8-4299-485C-A6D5-1705060E0848.jpg_1.jpeg`,
      `${P}/30DB7BB8-4299-485C-A6D5-1705060E0848.jpg_2.jpeg`,
    ],
  },
  {
    name: "Golden Cascade",
    slug: "golden-cascade",
    price: 9000,
    compare_at_price: 12000,
    category: "necklaces",
    is_featured: true,
    is_best_seller: false,
    in_stock: true,
    description:
      "A warm-gold fringe necklace with matching drop earrings. Light pours down the neckline like honey.",
    images: [
      `${P}/78D8F013-610F-4CFC-A9CA-C71A7D527818.jpg.jpeg`,
      `${P}/78D8F013-610F-4CFC-A9CA-C71A7D527818.jpg_1.jpeg`,
    ],
  },
  {
    name: "Eternal Wreath",
    slug: "eternal-wreath",
    price: 6500,
    compare_at_price: 8000,
    category: "necklaces",
    is_featured: false,
    is_best_seller: true,
    in_stock: true,
    description:
      "A laurel-wreath pendant of marquise and pavé stones, with matching statement earrings.",
    images: [
      `${P}/E1593421-2D2E-4CE4-99E6-E0C01B0EDB7E.jpg.jpeg`,
      `${P}/E1593421-2D2E-4CE4-99E6-E0C01B0EDB7E.jpg_1.jpeg`,
    ],
  },
  {
    name: "Heart of Light",
    slug: "heart-of-light",
    price: 2950,
    compare_at_price: 3800,
    category: "necklaces",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A petite halo-heart pendant on a fine sterling chain. The everyday piece you'll never take off.",
    images: [
      `${P}/IMG_2297.jpg.jpeg`,
      `${P}/IMG_2297.jpg_1.jpeg`,
      `${P}/IMG_2297.jpg_2.jpeg`,
      `${P}/f95deb78-1594-4bf1-adb7-9d29d77631b9.jpg.jpeg`,
      `${P}/f95deb78-1594-4bf1-adb7-9d29d77631b9.jpg_1.jpeg`,
      `${P}/necklace.png`,
    ],
  },

  // ----------------------------------------------------------- BRIDAL SETS
  {
    name: "The Starry Night Regency",
    slug: "starry-night-regency",
    price: 15500,
    compare_at_price: 20000,
    category: "bridal-sets",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A complete bridal set — necklace, earrings, bracelet and ring — inspired by the night sky. Timeless and regal.",
    images: [
      `${P}/613C4392-95A9-4D9B-A95F-482D08EF599F.jpg.jpeg`,
      `${P}/613C4392-95A9-4D9B-A95F-482D08EF599F.jpg_1.jpeg`,
      `${P}/613C4392-95A9-4D9B-A95F-482D08EF599F.jpg_2.jpeg`,
      `${P}/613C4392-95A9-4D9B-A95F-482D08EF599F.jpg_3.jpeg`,
    ],
  },
  {
    name: "The Crown of Elegance",
    slug: "crown-of-elegance",
    price: 16500,
    compare_at_price: 20000,
    category: "bridal-sets",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A majestic full bridal suite — necklace, earrings, ring and bracelet. For the bride who deserves royalty.",
    images: [
      `${P}/91A183EB-A567-4D4A-A3E3-04D23C58A0FD.jpg.jpeg`,
      `${P}/91A183EB-A567-4D4A-A3E3-04D23C58A0FD.jpg_1.jpeg`,
    ],
  },
  {
    name: "Moonlight",
    slug: "moonlight",
    price: 13000,
    compare_at_price: 16000,
    category: "bridal-sets",
    is_featured: true,
    is_best_seller: false,
    in_stock: true,
    description:
      "A warm-gold bridal set with diamond fringe necklace, drop earrings, bracelet and ring. Soft as moonlight.",
    images: [
      `${P}/A47F0C95-8A15-46B6-83FB-35B658945610.jpg.jpeg`,
      `${P}/A47F0C95-8A15-46B6-83FB-35B658945610.jpg_1.jpeg`,
      `${P}/A47F0C95-8A15-46B6-83FB-35B658945610.jpg_2.jpeg`,
      `${P}/A47F0C95-8A15-46B6-83FB-35B658945610.jpg_3.jpeg`,
    ],
  },
  {
    name: "Emerald Royale",
    slug: "emerald-royale",
    price: 17500,
    compare_at_price: 22000,
    category: "bridal-sets",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "Our emerald-and-diamond bridal masterpiece — necklace, earrings, ring and bracelet. A true Moonbow heirloom.",
    images: [
      `${P}/D67FFEA8-129B-42E7-BC87-06CCEE267460.jpg.jpeg`,
      `${P}/D67FFEA8-129B-42E7-BC87-06CCEE267460.jpg_1.jpeg`,
    ],
  },
  {
    name: "Golden Heritage",
    slug: "golden-heritage",
    price: 14000,
    compare_at_price: 18000,
    category: "bridal-sets",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "An emerald-cut gold set — necklace, earrings and bracelet — with old-world romance.",
    images: [
      `${P}/CFD60B50-CFE8-4811-9A40-F140A681E457.jpg.jpeg`,
      `${P}/CFD60B50-CFE8-4811-9A40-F140A681E457.jpg_1.jpeg`,
    ],
  },
  {
    name: "Vintage Romance",
    slug: "vintage-romance",
    price: 12500,
    compare_at_price: 15500,
    category: "bridal-sets",
    is_featured: false,
    is_best_seller: false,
    in_stock: true,
    description:
      "An emerald-cut diamond necklace with a graceful drop, paired with matching earrings. Candlelit elegance.",
    images: [
      `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg.jpeg`,
      `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg_1.jpeg`,
      `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg_2.jpeg`,
    ],
  },
  {
    name: "Royal Gold",
    slug: "royal-gold",
    price: 13500,
    compare_at_price: 17000,
    category: "bridal-sets",
    is_featured: false,
    is_best_seller: true,
    in_stock: true,
    description:
      "A glittering gold suite — emerald-cut necklace, drop earrings and tennis bracelet. Pure opulence.",
    images: [
      `${P}/F2F939AF-0F59-480A-827D-F0DE95863C99.jpg.jpeg`,
      `${P}/F2F939AF-0F59-480A-827D-F0DE95863C99.jpg_1.jpeg`,
    ],
  },

  // ----------------------------------------------------- CHROMA COLLECTION
  {
    name: '"Fire & Flames" — The Chroma Collection',
    slug: "fire-flames-the-chroma-collection",
    price: 27000,
    compare_at_price: 30000,
    category: "other",
    is_featured: true,
    is_best_seller: true,
    in_stock: true,
    description:
      "A luxury ensemble — statement necklace with a center-drop focal point and matching linear drop earrings. A polished, fluid collar structure accented by a meticulous arrangement of emerald-cut and brilliant-round zircons. Crafted from hypoallergenic 316L surgical-grade stainless steel with a high-mirror rhodium-plated finish and premium AAA+ white cubic zircons. Nickel-free, lead-free, secure custom clasp.",
    images: [
      `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg.jpeg`,
      `${P}/30DB7BB8-4299-485C-A6D5-1705060E0848.jpg.jpeg`,
      `${P}/D67FFEA8-129B-42E7-BC87-06CCEE267460.jpg.jpeg`,
      `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg_1.jpeg`,
    ],
  },
];

export const seedProducts: Product[] = raw.map((p, i) => ({
  ...p,
  id: `seed-${i + 1}`,
  stock_count: p.in_stock ? 10 : 0,
  tags: [],
  created_at: now,
  updated_at: now,
}));

const idBySlug = (slug: string) =>
  seedProducts.find((p) => p.slug === slug)?.id ?? "";

const pick = (...slugs: string[]) => slugs.map(idBySlug).filter(Boolean);

export const seedCollections: Collection[] = [
  {
    id: "col-chroma",
    name: "The Chroma Collection",
    slug: "the-chroma-collection",
    description:
      "Our boldest, most vivid pieces — color, fire and brilliance in surgical-grade luxury. Rare like you.",
    image: `${P}/CF2959C7-C8C3-4148-BD38-233EFBA47F06.jpg.jpeg`,
    product_ids: pick("fire-flames-the-chroma-collection", "emerald-empress", "emerald-royale"),
    is_featured: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "col-best",
    name: "Best Sellers",
    slug: "best-sellers",
    description: "The pieces our customers can't stop wearing.",
    image: `${P}/50B7C7AE-2ECD-4231-83F6-B978525EC927.jpg.jpeg`,
    product_ids: pick(
      "twilight",
      "rose-quartz",
      "the-moonbow-muse",
      "starry-night-regency"
    ),
    is_featured: true,
    created_at: now,
    updated_at: now,
  },
];

export const seedReviews: Review[] = [
  {
    id: "rev-1",
    product_id: idBySlug("twilight"),
    author_name: "Ayesha K.",
    rating: 5,
    comment:
      "Absolutely stunning! Even prettier in person and the sparkle is unreal. Delivery was fast.",
    approved: true,
    created_at: now,
  },
  {
    id: "rev-2",
    product_id: idBySlug("twilight"),
    author_name: "Fatima R.",
    rating: 4,
    comment: "Beautiful ring, fits perfectly. Packaging was lovely too.",
    approved: true,
    created_at: now,
  },
  {
    id: "rev-3",
    product_id: idBySlug("rose-quartz"),
    author_name: "Hira M.",
    rating: 5,
    comment: "Got so many compliments. The pink heart is gorgeous 😍",
    approved: true,
    created_at: now,
  },
  {
    id: "rev-4",
    product_id: idBySlug("fire-flames-the-chroma-collection"),
    author_name: "Zara A.",
    rating: 5,
    comment: "Wore it to my engagement — felt like royalty. Worth every rupee.",
    approved: true,
    created_at: now,
  },
];

export const seedSettings: SiteSettings = {
  hero_tagline: "RARE LIKE YOU",
  hero_title: "DREAM SPARK",
  hero_subtitle:
    "Discover timeless jewelry designed to add sparkle to every special moment.",
  phone: "+92 304 4690001",
  email: "moonbownco@gmail.com",
  address: "Lahore Pakistan",
  instagram_url:
    "https://www.instagram.com/moonbowandco?igsh=MWs2OG03bDUzYjB6MQ%3D%3D&utm_source=qr",
  tiktok_url: "https://www.tiktok.com/@moonbowandco?_r=1&_t=ZS-93v2hJP72cU",
  announcement_bar:
    "Free delivery on orders above Rs. 3000 across Pakistan 🇵🇰",
};
