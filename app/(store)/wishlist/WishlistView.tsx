"use client";

import Link from "next/link";
import { Heart, X } from "lucide-react";
import { notify } from "@/lib/notify";
import { useWishlist } from "@/components/wishlist/WishlistContext";
import { useCart } from "@/components/cart/CartContext";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { PriceDisplay } from "@/components/products/PriceDisplay";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/home/SectionHeading";
import type { Product } from "@/lib/types";

export function WishlistView() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <SectionHeading eyebrow="Saved For Later">Your Wishlist</SectionHeading>

      {items.length === 0 ? (
        <div className="text-center py-16 text-muted">
          <Heart size={44} strokeWidth={1} className="mx-auto mb-4" />
          <p>Your wishlist is empty.</p>
          <ButtonLink href="/catalog" variant="gold" className="mt-6">
            Explore Collection
          </ButtonLink>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.product_id}
              className="relative flex gap-4 border border-border bg-surface p-4"
            >
              <button
                onClick={() => remove(item.product_id)}
                className="absolute top-2 right-2 text-muted hover:text-sale"
                aria-label="Remove"
              >
                <X size={18} />
              </button>
              <Link
                href={`/products/${item.slug}`}
                className="relative h-28 w-24 shrink-0 overflow-hidden bg-bg"
              >
                <ImageWithFallback
                  src={item.image ?? ""}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-col min-w-0">
                <Link
                  href={`/products/${item.slug}`}
                  className="font-serif text-lg hover:text-secondary"
                >
                  {item.name}
                </Link>
                <PriceDisplay
                  price={item.price}
                  compareAt={item.compare_at_price}
                  className="mt-1 text-sm"
                />
                <div className="mt-auto pt-3">
                  {item.in_stock ? (
                    <Button
                      size="sm"
                      onClick={() => {
                        addItem({
                          id: item.product_id,
                          slug: item.slug,
                          name: item.name,
                          price: item.price,
                          images: item.image ? [item.image] : [],
                        } as Product);
                        notify.success(`${item.name} added to cart`);
                      }}
                    >
                      Add to Cart
                    </Button>
                  ) : (
                    <span className="text-xs uppercase tracking-wide text-muted">
                      Sold Out
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
