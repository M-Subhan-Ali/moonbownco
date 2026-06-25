import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/home/SectionHeading";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Moonbow & Co, Lahore.",
};

export default async function ContactPage() {
  const settings = await getSettings();

  const rows = [
    { icon: Phone, label: "Phone", value: settings.phone, href: `tel:${settings.phone}` },
    { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { icon: MapPin, label: "Address", value: settings.address },
    {
      icon: InstagramIcon,
      label: "Instagram",
      value: "@moonbowandco",
      href: settings.instagram_url,
    },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12">
      <SectionHeading>Contact Us</SectionHeading>
      <p className="text-center text-muted mb-10">
        We&apos;d love to hear from you. Reach out for orders, custom pieces, or
        any questions.
      </p>
      <div className="space-y-5">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center gap-4 border border-border bg-surface p-4"
          >
            <r.icon size={22} className="text-secondary shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">
                {r.label}
              </p>
              {r.href ? (
                <a href={r.href} className="hover:text-secondary">
                  {r.value}
                </a>
              ) : (
                <p>{r.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
