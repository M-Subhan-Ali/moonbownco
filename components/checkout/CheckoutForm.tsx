"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import type { PaymentMethod } from "@/lib/types";

export function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [payment, setPayment] = useState<PaymentMethod>("cod");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (items.length === 0) {
      notify.error("Your cart is empty.");
      return;
    }
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.get("name"),
          customer_phone: form.get("phone"),
          customer_email: form.get("email") || null,
          customer_address: form.get("address"),
          city: form.get("city"),
          notes: form.get("notes") || null,
          payment_method: payment,
          items: items.map((i) => ({
            product_id: i.product_id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          total: subtotal,
        }),
      });
      if (!res.ok) throw new Error("Order failed");
      clear();
      notify.success("Order placed!");
      router.push("/thank-you");
    } catch {
      notify.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const input =
    "w-full border border-border bg-surface px-3 py-2.5 text-sm focus:border-secondary outline-none";

  if (items.length === 0) {
    return (
      <p className="text-center text-muted py-16">
        Your cart is empty.{" "}
        <a href="/catalog" className="text-secondary underline">
          Browse products
        </a>
        .
      </p>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="name" required placeholder="Full name *" className={input} />
          <input name="phone" required placeholder="Phone number *" className={input} />
        </div>
        <input name="email" type="email" placeholder="Email (optional)" className={input} />
        <input name="address" required placeholder="Delivery address *" className={input} />
        <input name="city" required placeholder="City *" className={input} />
        <textarea name="notes" rows={3} placeholder="Order notes (optional)" className={input} />

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium mb-1">Payment Method</legend>
          {(
            [
              { value: "cod", label: "Cash on Delivery" },
              { value: "bank_transfer", label: "Bank Transfer" },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-3 border border-border p-3 cursor-pointer text-sm"
            >
              <input
                type="radio"
                name="payment"
                value={opt.value}
                checked={payment === opt.value}
                onChange={() => setPayment(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </fieldset>

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Placing Order…" : "Place Order"}
        </Button>
      </form>

      <aside className="h-fit border border-border bg-surface p-5">
        <h2 className="font-serif text-xl mb-4">Order Summary</h2>
        <ul className="space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.product_id} className="flex justify-between gap-2">
              <span className="text-muted">
                {i.name} × {i.quantity}
              </span>
              <span>{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-border pt-4 flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
