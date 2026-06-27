"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Cinematic fade between routes. Keyed by pathname so the entrance replays on
 * every navigation.
 *
 * Intentionally animates ONLY opacity — no transform or filter — so the wrapper
 * never becomes a containing block for `position: fixed` descendants (modals,
 * the mobile filter drawer, etc.). Disabled entirely under reduced-motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
