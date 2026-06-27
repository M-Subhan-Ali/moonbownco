import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Badge } from "@/components/ui/Badge";
import { WishlistHeart } from "./WishlistHeart";
import { PriceDisplay } from "./PriceDisplay";
import { ProductCardLink } from "./ProductCardLink";
import { Tilt } from "@/components/ui/motion/Tilt";
import { discountPercent } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.compare_at_price);
  const soldOut = !product.in_stock;
  const hasSecond = product.images?.length > 1;

  return (
    <div className="group relative block">
      <WishlistHeart product={product} />
      <ProductCardLink
        slug={product.slug}
        image={product.images?.[0] ?? ""}
        alt={product.name}
        className="block"
      >
      <Tilt>
      <div
        data-zoom-image
        className="relative aspect-[4/5] overflow-hidden bg-bg"
      >
        {/* Primary image */}
        <ImageWithFallback
          src={product.images?.[0] ?? ""}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-0"
        />
        {/* Secondary image revealed on hover */}
        {hasSecond && (
          <ImageWithFallback
            src={product.images[1]}
            alt={`${product.name} alternate`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-0 scale-110 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
          />
        )}

        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {soldOut && <Badge tone="muted">Sold Out</Badge>}
          {!soldOut && discount && <Badge tone="sale">-{discount}%</Badge>}
        </div>

        {/* Quick-view overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <div className="m-3 bg-white/95 backdrop-blur py-3 text-center text-xs uppercase tracking-[0.2em] text-primary shadow-lg">
            View Details
          </div>
        </div>
      </div>
      </Tilt>

      <div className="pt-4 text-center">
        <h3 className="font-serif text-lg leading-tight transition-colors group-hover:text-secondary">
          {product.name}
        </h3>
        <PriceDisplay
          price={product.price}
          compareAt={product.compare_at_price}
          className="justify-center mt-1 text-sm"
        />
      </div>
      </ProductCardLink>
    </div>
  );
}
