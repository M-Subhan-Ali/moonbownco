"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ChevronDown, Search, Heart, User } from "lucide-react";
import { InstagramIcon, TikTokIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
  collections: { label: string; href: string }[];
}

export function MobileMenu({ open, onClose, collections }: Props) {
  const [catalogOpen, setCatalogOpen] = useState(true);

  // Lock body scroll while the full-screen menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const item = "block w-full";

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] md:hidden flex flex-col bg-[#fffdf8] text-primary transition-all duration-500",
        open
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none"
      )}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-border shrink-0">
        <Link
          href="/"
          onClick={onClose}
          className="font-serif text-xl tracking-wide"
        >
          Moonbow <span className="text-secondary">&amp;</span> Co
        </Link>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-black/5"
        >
          <X size={20} />
        </button>
      </div>

      {/* Links */}
      <nav
        className={cn(
          "flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1 transition-all duration-500",
          open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        )}
      >
        <MenuLink href="/" onClose={onClose}>
          Home
        </MenuLink>

        {/* Catalog accordion */}
        <button
          onClick={() => setCatalogOpen((s) => !s)}
          className="flex items-center justify-between py-3.5 font-serif text-2xl border-b border-border/60"
        >
          Catalog
          <ChevronDown
            size={22}
            className={cn(
              "text-secondary transition-transform duration-300",
              catalogOpen && "rotate-180"
            )}
          />
        </button>
        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            catalogOpen ? "max-h-72" : "max-h-0"
          )}
        >
          <div className="flex flex-col py-2 pl-4">
            <SubLink href="/catalog" onClose={onClose}>
              All Products
            </SubLink>
            {collections.map((c) => (
              <SubLink key={c.href} href={c.href} onClose={onClose}>
                {c.label}
              </SubLink>
            ))}
          </div>
        </div>

        <Link
          href="/collections/the-chroma-collection"
          onClick={onClose}
          className="py-3.5 font-serif text-2xl border-b border-border/60 gold-text w-fit"
        >
          The Chroma Collection
        </Link>

        <MenuLink href="/contact" onClose={onClose}>
          Contact
        </MenuLink>

        {/* Quick actions */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <QuickAction href="/search" onClose={onClose} icon={<Search size={20} />}>
            Search
          </QuickAction>
          <QuickAction href="/wishlist" onClose={onClose} icon={<Heart size={20} />}>
            Wishlist
          </QuickAction>
          <QuickAction href="/login" onClose={onClose} icon={<User size={20} />}>
            Login
          </QuickAction>
        </div>
      </nav>

      {/* Footer / socials */}
      <div className="shrink-0 border-t border-border px-6 py-5 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">
          Rare Like You
        </span>
        <div className="flex items-center gap-4 text-primary">
          <a
            href="https://www.instagram.com/moonbowandco"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-secondary"
          >
            <InstagramIcon size={20} />
          </a>
          <a
            href="https://www.tiktok.com/@moonbowandco"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hover:text-secondary"
          >
            <TikTokIcon size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}

function MenuLink({
  href,
  onClose,
  children,
}: {
  href: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="py-3.5 font-serif text-2xl border-b border-border/60 hover:text-secondary transition-colors"
    >
      {children}
    </Link>
  );
}

function SubLink({
  href,
  onClose,
  children,
}: {
  href: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="py-2 text-base text-muted hover:text-secondary hover:pl-1 transition-all"
    >
      {children}
    </Link>
  );
}

function QuickAction({
  href,
  onClose,
  icon,
  children,
}: {
  href: string;
  onClose: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className="flex flex-col items-center justify-center gap-1.5 border border-border py-4 text-xs uppercase tracking-wide text-muted hover:border-secondary hover:text-secondary transition-colors"
    >
      <span className="text-primary">{icon}</span>
      {children}
    </Link>
  );
}
