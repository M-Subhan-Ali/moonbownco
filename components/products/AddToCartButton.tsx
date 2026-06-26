"use client";

import { notify } from "@/lib/notify";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  if (!product.in_stock) {
    return (
      <Button disabled size="lg" variant="outline" className="w-full">
        Sold Out
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      className="w-full"
      onClick={() => {
        addItem(product);
        notify.success(`${product.name} added to cart`);
      }}
    >
      Add to Cart
    </Button>
  );
}
