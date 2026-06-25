import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Thank You" };

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <CheckCircle size={56} className="mx-auto text-secondary" strokeWidth={1.2} />
      <h1 className="mt-6 font-serif text-3xl sm:text-4xl">Thank You!</h1>
      <p className="mt-3 text-muted">
        Your order has been placed successfully. We&apos;ll contact you shortly
        on your phone number to confirm the details.
      </p>
      <ButtonLink href="/catalog" variant="gold" size="lg" className="mt-8">
        Continue Shopping
      </ButtonLink>
    </div>
  );
}
