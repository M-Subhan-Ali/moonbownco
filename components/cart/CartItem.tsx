"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./CartContext";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { formatPrice } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/lib/types";

export function CartItem({ item }: { item: CartItemType }) {
  const { setQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-4">
      <div className="relative h-20 w-16 shrink-0 bg-bg overflow-hidden">
        <ImageWithFallback
          src={item.image ?? ""}
          alt={item.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{item.name}</p>
        <p className="text-secondary text-sm">{formatPrice(item.price)}</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex items-center border border-border">
            <button
              className="p-1.5"
              onClick={() => setQuantity(item.product_id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              className="p-1.5"
              onClick={() => setQuantity(item.product_id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>
          <button
            onClick={() => removeItem(item.product_id)}
            className="text-muted hover:text-sale"
            aria-label="Remove item"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
