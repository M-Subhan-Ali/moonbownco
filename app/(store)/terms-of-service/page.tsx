import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <SectionHeading>Terms of Service</SectionHeading>
      <div className="space-y-4 text-muted leading-relaxed text-sm">
        <p>
          By placing an order with Moonbow &amp; Co you agree to provide
          accurate contact and delivery information and to pay the order total on
          delivery (Cash on Delivery) or via the agreed bank transfer.
        </p>
        <p>
          Product colours may vary slightly from photographs due to lighting and
          screen settings. All designs and images remain the property of Moonbow
          &amp; Co.
        </p>
        <p>
          Prices are listed in PKR and may change without notice. Free delivery
          applies to orders above Rs. 3000 across Pakistan.
        </p>
      </div>
    </div>
  );
}
