# Moonbow & Co — Jewelry E-Commerce

A full-stack jewelry storefront + custom admin dashboard for **Moonbow & Co**, a Pakistani
jewelry brand based in Lahore. Built so the owner has full control over products, collections,
images, reviews and site content — no Shopify required.

Live reference design: <https://moonbownco.shop/>

---

## Tech Stack

| Layer            | Choice                                                            |
| ---------------- | ----------------------------------------------------------------- |
| Framework        | **Next.js 16** (App Router, Turbopack) + **React 19**             |
| Language         | TypeScript (strict)                                               |
| Styling          | **Tailwind CSS v4** (CSS-based `@theme`, no `tailwind.config.js`) |
| Fonts            | Cormorant Garamond (headings) + Inter (body) via `next/font`      |
| Icons            | `lucide-react` (+ custom Instagram/TikTok SVGs)                   |
| Notifications    | `react-hot-toast`                                                 |
| Database         | **Supabase** (Postgres + Storage) — optional                      |
| Data fallback    | In-memory seed store (works with **zero** configuration)          |
| Admin auth       | Lightweight cookie session (no external service)                  |

> **Important:** This is Next.js **16**. Conventions differ from older versions:
> middleware is now **`proxy.ts`**, route/page `params` & `searchParams` are **async
> (Promises)**, and there is **no `src/` directory** — app code lives at the repo root with the
> import alias `@/*` → `./*`.

---

## Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
```

The site runs immediately in **demo mode** using local seed data (29 products, 2 collections,
sample reviews). No database or keys required.

**Admin:** go to `/login`. Default password is `admin` (set `ADMIN_PASSWORD` to change).

### Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start dev server                     |
| `npm run build` | Production build                     |
| `npm run start` | Serve production build (port 3000)   |
| `npm run lint`  | ESLint                               |

---

## Environment Variables

Copy `.env.example` → `.env.local`. **All are optional** — leave Supabase blank to use local data.

```env
# Admin auth (built-in)
ADMIN_PASSWORD=change-me               # password for /admin (default "admin" in dev)
ADMIN_SESSION_SECRET=long-random-string # signs the admin session cookie

# Supabase (optional — enables persistent storage)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Folder Structure

```
moonbownco/
├── proxy.ts                      # Edge gate for /admin (Next 16 "middleware")
├── next.config.ts                # Image remote patterns (picsum, *.supabase.co)
├── .env.example
│
├── app/
│   ├── layout.tsx                # Root: fonts, CartProvider, WishlistProvider, Toaster
│   ├── globals.css               # Tailwind v4 @theme + design tokens + animations
│   │
│   ├── (store)/                  # Storefront route group (shared chrome)
│   │   ├── layout.tsx            # AnnouncementBar + Header + Footer + CartDrawer
│   │   ├── page.tsx              # Homepage
│   │   ├── catalog/page.tsx      # All products grid
│   │   ├── collections/[category]/page.tsx   # Category OR custom collection
│   │   ├── products/[slug]/page.tsx          # Product detail (gallery, reviews…)
│   │   ├── search/               # page.tsx + SearchInput.tsx
│   │   ├── wishlist/             # page.tsx + WishlistView.tsx
│   │   ├── checkout/page.tsx
│   │   ├── thank-you/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy-policy/ refund-policy/ terms-of-service/   # policy pages
│   │
│   ├── login/                    # page.tsx (server gate) + LoginForm.tsx (client)
│   │
│   ├── admin/                    # Cookie-protected dashboard
│   │   ├── layout.tsx            # Verifies session, renders AdminSidebar
│   │   ├── page.tsx              # Dashboard (stats + recent orders)
│   │   ├── products/             # list, new, [id]/edit
│   │   ├── collections/          # list, new, [id]/edit
│   │   ├── orders/               # list, [id]
│   │   ├── reviews/page.tsx      # Moderate reviews
│   │   └── settings/page.tsx     # Edit site content
│   │
│   └── api/                      # Route Handlers (JSON APIs)
│       ├── auth/login | logout
│       ├── products | products/[id]
│       ├── collections | collections/[id]
│       ├── orders | orders/[id]
│       ├── reviews | reviews/[id]
│       ├── settings
│       └── upload                # Image upload (Supabase Storage or data-URL)
│
├── components/
│   ├── layout/    Header, Footer, AnnouncementBar (marquee), MobileMenu
│   ├── home/      HeroBanner, CategoryCards, FeaturedCollections, LatestCollection,
│   │              DiscoverSection, WhyChooseUs, SectionHeading
│   ├── products/  ProductCard, ProductGrid, ProductImageGallery (lightbox),
│   │              PriceDisplay, AddToCartButton, WishlistButton, WishlistHeart,
│   │              ProductReviews
│   ├── cart/      CartContext, CartDrawer, CartItem
│   ├── wishlist/  WishlistContext
│   ├── checkout/  CheckoutForm
│   ├── admin/     AdminSidebar, StatsCard, ProductForm, ProductsTable, ImageUploader,
│   │              CollectionForm, CollectionsTable, OrdersTable, ReviewsTable, SettingsForm
│   └── ui/        Button, Badge, StarRating, LoadingSpinner, ImageWithFallback,
│                  Reveal (scroll animations), icons
│
├── lib/
│   ├── types.ts          # Product, Collection, Review, Order, CartItem, SiteSettings…
│   ├── utils.ts          # cn, formatPrice (PKR), formatDate, slugify, discountPercent
│   ├── seed.ts           # Local catalog: products, collections, reviews, settings
│   ├── data.ts           # DATA ACCESS LAYER (Supabase ⇆ local fallback)
│   ├── auth.ts           # Cookie session helpers (hash, verify)
│   └── supabase/         # env, client (browser), server (SSR), admin (service role)
│
└── public/
    └── products/         # Product imagery
```

---

## Architecture & Patterns

### 1. Data access layer (`lib/data.ts`) — the core pattern

Every page/route reads and writes through `lib/data.ts`, **never** Supabase directly. Each
function checks whether Supabase env vars are present:

- **Configured** → queries Supabase (read client prefers service role, falls back to anon).
- **Not configured** → uses an in-memory store seeded from `lib/seed.ts` (`usingLocalData`).

This means the whole app — storefront **and** admin CRUD — is fully functional with no database.
Local data resets on server restart; configure Supabase for persistence.

Entities: **Products, Collections, Reviews, Orders, Site Settings**. Each has read +
(admin) write functions, e.g. `getProducts`, `createProduct`, `getCollectionBySlug`,
`createReview`, `summarizeReviews`, `updateOrderStatus`, `getSettings`.

### 2. Server vs Client components

- **Server components** (default) fetch data via `lib/data.ts` — homepage, catalog, collection,
  product, admin pages.
- **Client components** (`"use client"`) handle interactivity — cart, wishlist, forms, gallery
  lightbox, scroll animations, admin tables with toggles.
- `params` / `searchParams` are **awaited** (Next 16): `const { slug } = await params`.

### 3. Routing

- **Route groups:** `(store)` wraps all customer pages with the shared header/footer/cart;
  `admin` and `login` have their own layouts (no store chrome).
- **`/collections/[category]`** resolves a fixed category (`necklaces`, `rings`, `bridal-sets`,
  `other`) **or** a custom admin-created collection slug (e.g. `the-chroma-collection`).

### 4. Auth (`lib/auth.ts` + `proxy.ts`)

- Owner logs in at `/login`; `POST /api/auth/login` sets an httpOnly cookie containing
  `sha256(password : secret)`.
- **`proxy.ts`** (edge) redirects any `/admin/*` request without the cookie to `/login`.
- The **admin layout** re-verifies the cookie server-side (Node) for defense in depth.
- All mutating API routes call `isAuthenticated()`.

### 5. Cart & Wishlist (client state)

- `CartContext` and `WishlistContext` are React contexts persisted to **`localStorage`**
  (`moonbow_cart`, `moonbow_wishlist`). Both expose counts shown as header badges.
- Cart opens a slide-out `CartDrawer`; checkout posts to `POST /api/orders`.

### 6. Reviews & ratings

- Product pages show average star rating + list + a submission form (`ProductReviews`).
- `POST /api/reviews` is public (auto-approved); `DELETE /api/reviews/[id]` is admin-only.
- Admin moderates at `/admin/reviews`.

### 7. Images

- `next/image` everywhere via `ImageWithFallback` (shows a branded SVG placeholder on error and
  **re-syncs when `src` changes** — powers gallery thumbnail switching).
- Uploads (`POST /api/upload`) go to Supabase Storage bucket `product-images` when configured,
  otherwise return a base64 data URL so dev still works.
- `next.config.ts` allow-lists remote hosts; local `public/products/*` need no config.

### 8. Design system & animations

- **Tokens** in `globals.css` `:root` + `@theme inline`: primary `#1a1a1a`, gold
  `#8b6914`/`#c9a84c`, warm bg `#fafaf8`, sale red. Utilities `bg-primary`, `text-secondary`, etc.
- **Animations:** `Reveal` component (IntersectionObserver) fades/blurs/slides sections in on
  scroll with directional variants (`up`/`left`/`right`/`zoom`/`fade`) and stagger; hero
  ken-burns; gold shimmer text; marquee announcement bar; shine-sweep buttons; image lightbox.
  Respects `prefers-reduced-motion`.
- **Currency:** `formatPrice` → `Rs.3,250.00`. **Dates:** `formatDate` is locale-stable (UTC) to
  avoid SSR/client hydration mismatches.

---

## What the Owner Can Do (`/admin`)

- **Dashboard** — product/collection/order/review counts, revenue, recent orders.
- **Products** — add/edit/delete; drag-style image uploader; toggle Featured / Best Seller / In
  Stock; price, sale price, category, stock, tags.
- **Collections** — create curated collections (like *The Chroma Collection*) with a visual
  product picker, cover image, description; feature on homepage.
- **Orders** — view all orders + detail; update status (Pending → Confirmed → Shipped →
  Delivered / Cancelled).
- **Reviews** — view and remove customer reviews across all products.
- **Settings** — edit announcement bar, hero text, contact info, Instagram/TikTok URLs — no code.

---

## Storefront Features

Homepage (hero, category cards, signature collections, featured products, MOONLIGHT banner,
best sellers, discover grid, trust badges) · catalog · category & custom collections · product
detail (image lightbox gallery, star ratings + reviews, stock urgency, New/Low-Stock badges,
delivery info, "Pairs Well With") · search · wishlist · cart drawer · COD/Bank-transfer checkout
· thank-you · contact · policy pages. Fully responsive and mobile-first.

---

## Supabase Setup (optional, for persistence)

1. Create a project at [supabase.com](https://supabase.com); copy URL + anon + service-role keys
   into `.env.local`.
2. SQL editor → create tables: `products`, `orders`, `site_settings`, plus `collections`
   (with `product_ids text[]`) and `reviews`. Enable RLS with public read on products/collections/
   settings/approved-reviews and public insert on orders/reviews.
3. Storage → create a **public** bucket `product-images`.
4. Restart `npm run dev`. The data layer automatically switches from local to Supabase.

---

## Deployment

Vercel-ready. Push the repo, import into Vercel, add the `.env.local` variables under
**Settings → Environment Variables**, and deploy.

---

*Built for Moonbow & Co — Lahore, Pakistan 🌙*
