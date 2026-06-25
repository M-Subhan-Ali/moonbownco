"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/components/wishlist/WishlistContext";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function WishlistHeart({ product }: { product: Product }) {
  const { has, toggle } = useWishlist();
  const active = has(product.id);
  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(product);
      }}
      className={cn(
        "absolute top-2 right-2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur shadow transition-all hover:scale-110",
        active ? "text-sale" : "text-primary"
      )}
    >
      <Heart size={16} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
