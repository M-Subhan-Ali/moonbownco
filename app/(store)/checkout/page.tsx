import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <SectionHeading>Checkout</SectionHeading>
      <CheckoutForm />
    </div>
  );
}
