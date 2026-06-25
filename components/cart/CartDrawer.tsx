"use client";

import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { CartItem } from "./CartItem";
import { cn, formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { isOpen, close, items, subtotal } = useCart();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 transition-opacity",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={close}
      />
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface shadow-xl flex flex-col transition-transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-border">
          <h2 className="font-serif text-xl">Your Cart</h2>
          <button onClick={close} aria-label="Close cart" className="p-2">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted gap-3">
            <ShoppingBag size={40} strokeWidth={1} />
            <p>Your cart is empty.</p>
            <Link
              href="/catalog"
              onClick={close}
              className="text-secondary underline text-sm"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 divide-y divide-border">
              {items.map((item) => (
                <CartItem key={item.product_id} item={item} />
              ))}
            </div>
            <div className="border-t border-border p-5 space-y-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="block w-full text-center bg-primary text-white py-3 text-sm uppercase tracking-wide hover:bg-black/80"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
