"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, ChevronDown, Heart, Search } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";
import { useWishlist } from "@/components/wishlist/WishlistContext";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

const collections = [
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Rings", href: "/collections/rings" },
  { label: "Bridal Sets", href: "/collections/bridal-sets" },
];

const navLink =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full hover:text-secondary";

export function Header() {
  const { count, open } = useCart();
  const { count: wishCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-40 bg-surface/90 backdrop-blur border-b transition-all duration-300",
        scrolled ? "border-border shadow-sm" : "border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between h-16">
        <button
          className="md:hidden flex h-10 w-10 -ml-1.5 items-center justify-center rounded-full text-primary hover:bg-black/5"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} strokeWidth={1.8} />
        </button>

        <Link
          href="/"
          className="font-serif text-lg sm:text-2xl tracking-wide md:text-3xl whitespace-nowrap"
        >
          Moonbow <span className="text-secondary">&amp;</span> Co
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/" className={navLink}>
            Home
          </Link>
          <div className="relative group">
            <Link
              href="/catalog"
              className="flex items-center gap-1 hover:text-secondary"
            >
              Catalog{" "}
              <ChevronDown
                size={14}
                className="transition-transform duration-300 group-hover:rotate-180"
              />
            </Link>
            <div className="absolute left-0 top-full pt-3 invisible opacity-0 translate-y-1 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
              <div className="bg-surface border border-border shadow-xl min-w-48 py-2">
                {collections.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="block px-5 py-2.5 text-sm hover:bg-bg hover:text-secondary hover:pl-6 transition-all duration-200"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/contact" className={navLink}>
            Contact
          </Link>
          <Link
            href="/collections/the-chroma-collection"
            className="tracking-widest text-xs gold-text font-semibold"
          >
            THE CHROMA COLLECTION
          </Link>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <Link
            href="/search"
            className="p-1.5 sm:p-2 hover:text-secondary"
            aria-label="Search"
          >
            <Search size={20} />
          </Link>
          <Link
            href="/wishlist"
            className="relative p-1.5 sm:p-2 hover:text-secondary"
            aria-label="Wishlist"
          >
            <Heart size={20} />
            {wishCount > 0 && (
              <span className="absolute top-0 right-0 bg-sale text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </Link>
          <button
            onClick={open}
            className="relative p-1.5 sm:p-2"
            aria-label="Open cart"
          >
            <ShoppingBag size={22} />
            {count > 0 && (
              <span className="absolute top-0 right-0 bg-secondary text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>

    <MobileMenu
      open={mobileOpen}
      onClose={() => setMobileOpen(false)}
      collections={collections}
    />
    </>
  );
}
