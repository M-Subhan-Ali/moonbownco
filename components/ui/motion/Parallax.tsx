"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

/**
 * Scroll-linked parallax wrapper. Translates its children vertically as the
 * element travels through the viewport, adding cinematic depth to imagery.
 *
 * Children that overflow should sit in an `overflow-hidden` parent; oversize
 * the inner art (e.g. `-inset-[8%]`) so the parallax shift never reveals gaps.
 * GPU-friendly (transform only) and disabled under reduced-motion.
 */
export function Parallax({
  children,
  className,
  /** Total travel distance in pixels across the full scroll range. */
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useSpring(
    useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]),
    { stiffness: 120, damping: 30, mass: 0.5 }
  );

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, height: "100%", width: "100%" }}>
        {children}
      </motion.div>
    </div>
  );
}
