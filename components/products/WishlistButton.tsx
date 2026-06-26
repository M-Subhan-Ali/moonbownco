"use client";

import { Heart } from "lucide-react";
import { notify } from "@/lib/notify";
import { useWishlist } from "@/components/wishlist/WishlistContext";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function WishlistButton({ product }: { product: Product }) {
  const { has, toggle } = useWishlist();
  const active = has(product.id);

  return (
    <button
      onClick={() => {
        toggle(product);
        notify.success(
          active ? "Removed from wishlist" : "Added to wishlist"
        );
      }}
      className={cn(
        "shine inline-flex h-12 items-center justify-center gap-2 border text-sm uppercase tracking-wide transition-colors",
        active
          ? "border-sale bg-sale/5 text-sale"
          : "border-primary text-primary hover:bg-primary hover:text-white"
      )}
    >
      <Heart size={16} fill={active ? "currentColor" : "none"} />
      {active ? "Wishlisted" : "Add to Wishlist"}
    </button>
  );
}
