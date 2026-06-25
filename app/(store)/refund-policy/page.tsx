import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";

export const metadata: Metadata = { title: "Refund Policy" };

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <SectionHeading>Refund Policy</SectionHeading>
      <div className="space-y-4 text-muted leading-relaxed text-sm">
        <p>
          Due to the delicate, personal nature of jewelry, all sales are
          generally final and non-refundable.
        </p>
        <p>
          If your item arrives damaged or incorrect, please contact us within 48
          hours of delivery with photos and your order details. We will arrange a
          replacement of the same item where possible.
        </p>
        <p>
          Exchange requests are reviewed case by case. Reach us at
          moonbownco@gmail.com or +92 304 4690001.
        </p>
      </div>
    </div>
  );
}
