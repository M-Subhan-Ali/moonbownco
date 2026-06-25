import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Truck, ShieldCheck, Sparkles } from "lucide-react";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { PriceDisplay } from "@/components/products/PriceDisplay";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { WishlistButton } from "@/components/products/WishlistButton";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductReviews } from "@/components/products/ProductReviews";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { SectionHeading } from "@/components/home/SectionHeading";
import {
  getProductBySlug,
  getProducts,
  getReviews,
  summarizeReviews,
} from "@/lib/data";
import { CATEGORY_LABELS, discountPercent } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description ?? `Shop ${product.name} at Moonbow & Co.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const discount = discountPercent(product.price, product.compare_at_price);
  const reviews = await getReviews(product.id);
  const { average, count } = summarizeReviews(reviews);
  const related = (await getProducts({ category: product.category }))
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const lowStock =
    product.in_stock && product.stock_count > 0 && product.stock_count <= 5;
  const isNew =
    Date.now() - new Date(product.created_at).getTime() <
    1000 * 60 * 60 * 24 * 30;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="grid gap-6 md:gap-10 md:grid-cols-2">
        <ProductImageGallery images={product.images} alt={product.name} />

        <div className="md:py-4 animate-fade-up">
          <div className="flex items-center gap-2">
            <p className="text-xs uppercase tracking-widest text-muted">
              {CATEGORY_LABELS[product.category]}
            </p>
            {isNew && <Badge tone="gold">New</Badge>}
            {lowStock && <Badge tone="sale">Low Stock</Badge>}
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl">
            {product.name}
          </h1>

          {/* Rating summary */}
          <div className="mt-3 flex items-center gap-2">
            <StarRating value={average} size={16} />
            <span className="text-sm text-muted">
              {count > 0 ? `${average.toFixed(1)} (${count})` : "No reviews yet"}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <PriceDisplay
              price={product.price}
              compareAt={product.compare_at_price}
              className="text-lg sm:text-xl"
            />
            {discount && <Badge tone="sale">-{discount}%</Badge>}
          </div>

          {/* Stock urgency */}
          {lowStock && (
            <p className="mt-3 text-sm font-medium text-sale">
              🔥 Hurry! Only {product.stock_count} left in stock.
            </p>
          )}

          {product.description && (
            <p className="mt-6 leading-relaxed text-muted">
              {product.description}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 max-w-xs">
            <AddToCartButton product={product} />
            <WishlistButton product={product} />
          </div>

          {/* Trust + delivery */}
          <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted">
            <p className="flex items-center gap-3">
              <Truck size={18} className="text-secondary shrink-0" />
              Delivery: 3–7 days (Pakistan) · 12–26 days (International)
            </p>
            <p className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-secondary shrink-0" />
              Cash on Delivery &amp; Bank Transfer · Secure checkout
            </p>
            <p className="flex items-center gap-3">
              <Sparkles size={18} className="text-secondary shrink-0" />
              Premium quality guarantee · Adjustable, custom fit
            </p>
          </div>
        </div>
      </div>

      <ProductReviews productId={product.id} initialReviews={reviews} />

      {related.length > 0 && (
        <div className="mt-20">
          <SectionHeading eyebrow="Complete The Look">
            Pairs Well With
          </SectionHeading>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
