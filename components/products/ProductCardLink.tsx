"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useProductTransition } from "./transition/ProductTransition";

/**
 * Product card link that triggers the cinematic zoom transition. Falls back to
 * plain navigation for modifier/middle clicks (open-in-new-tab), reduced-motion
 * users, and missing images — so default routing and accessibility are intact.
 *
 * The element to lift is marked with `[data-zoom-image]` inside the children;
 * we measure its on-screen rect at click time and hand it to the transition.
 */
export function ProductCardLink({
  slug,
  image,
  alt,
  className,
  children,
}: {
  slug: string;
  image: string;
  alt: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { start } = useProductTransition();

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (
      reduce ||
      !image ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return; // let the browser navigate normally
    }
    const imgEl =
      ref.current?.querySelector<HTMLElement>("[data-zoom-image]");
    if (!imgEl) return;

    // Reuse the exact image the card already loaded. next/image serves an
    // optimized URL (e.g. /_next/image?url=…&w=640), so reading currentSrc
    // guarantees a cache hit in the overlay — otherwise it would re-download
    // the raw original and visibly stream in mid-zoom.
    const innerImg = imgEl.querySelector<HTMLImageElement>("img");
    const loadedSrc = innerImg?.currentSrc || innerImg?.src || image;

    const rect = imgEl.getBoundingClientRect();
    e.preventDefault();
    start({
      slug,
      src: loadedSrc,
      alt,
      rect: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
    });
  }

  return (
    <Link
      ref={ref}
      href={`/products/${slug}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
