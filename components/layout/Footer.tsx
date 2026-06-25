import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon, TikTokIcon } from "@/components/ui/icons";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-primary text-white/80 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-2 gap-8 md:gap-10 md:grid-cols-4">
        <div className="col-span-2 md:col-span-2">
          <div className="font-serif text-2xl text-white">
            Moonbow <span className="text-accent">&amp;</span> Co
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Handcrafted jewelry from Lahore, Pakistan — designed to add sparkle
            to every special moment.
          </p>
          <div className="mt-4 flex items-center gap-4">
            {settings.instagram_url && (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-accent"
              >
                <InstagramIcon size={20} />
              </a>
            )}
            {settings.tiktok_url && (
              <a
                href={settings.tiktok_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-accent"
              >
                <TikTokIcon size={20} />
              </a>
            )}
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                aria-label="Email"
                className="hover:text-accent"
              >
                <Mail size={20} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/search" className="hover:text-accent">
                Search
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-accent">
                Refund Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-accent">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-accent">
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">
            Shop
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/collections/necklaces" className="hover:text-accent">
                Necklaces
              </Link>
            </li>
            <li>
              <Link href="/collections/rings" className="hover:text-accent">
                Rings
              </Link>
            </li>
            <li>
              <Link
                href="/collections/bridal-sets"
                className="hover:text-accent"
              >
                Bridal Sets
              </Link>
            </li>
            <li>
              <Link
                href="/collections/the-chroma-collection"
                className="hover:text-accent"
              >
                The Chroma Collection
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} Moonbow &amp; Co. {settings.address}.
      </div>
    </footer>
  );
}
