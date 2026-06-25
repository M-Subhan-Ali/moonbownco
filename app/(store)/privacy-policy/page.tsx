import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <SectionHeading>Privacy Policy</SectionHeading>
      <div className="space-y-4 text-muted leading-relaxed text-sm">
        <p>
          At Moonbow &amp; Co we respect your privacy. We collect only the
          information needed to process and deliver your orders — your name,
          phone number, delivery address and (optionally) email.
        </p>
        <p>
          Your information is never sold or shared with third parties except as
          required to fulfil and deliver your order (for example, our courier
          partners).
        </p>
        <p>
          We use industry-standard measures to keep your data secure. For any
          privacy questions, contact us at moonbownco@gmail.com.
        </p>
      </div>
    </div>
  );
}
