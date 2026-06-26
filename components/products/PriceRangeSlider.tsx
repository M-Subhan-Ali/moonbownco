"use client";

import { useCallback } from "react";
import { formatPrice } from "@/lib/utils";

/**
 * Accessible dual-thumb price range slider built from two overlaid native
 * range inputs (no external dependency). The fill bar between the thumbs is
 * rendered with CSS custom properties so it tracks the current selection.
 */
export function PriceRangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
}: {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (next: [number, number]) => void;
}) {
  const [lo, hi] = value;
  const range = Math.max(max - min, 1);
  const loPct = ((lo - min) / range) * 100;
  const hiPct = ((hi - min) / range) * 100;

  const setLo = useCallback(
    (v: number) => onChange([Math.min(v, hi), hi]),
    [hi, onChange]
  );
  const setHi = useCallback(
    (v: number) => onChange([lo, Math.max(v, lo)]),
    [lo, onChange]
  );

  // Single point (all products same price) — nothing to drag.
  if (max <= min) {
    return (
      <p className="text-sm text-muted">{formatPrice(min)}</p>
    );
  }

  return (
    <div>
      <div className="relative h-6">
        {/* Track */}
        <span className="absolute top-1/2 left-0 right-0 h-[3px] -translate-y-1/2 rounded-full bg-border" />
        {/* Selected fill */}
        <span
          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-secondary"
          style={{ left: `${loPct}%`, right: `${100 - hiPct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={lo}
          onChange={(e) => setLo(Number(e.target.value))}
          aria-label="Minimum price"
          className="price-thumb absolute inset-x-0 top-0 h-6 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={hi}
          onChange={(e) => setHi(Number(e.target.value))}
          aria-label="Maximum price"
          className="price-thumb absolute inset-x-0 top-0 h-6 w-full appearance-none bg-transparent"
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="font-medium text-primary">{formatPrice(lo)}</span>
        <span className="text-muted">—</span>
        <span className="font-medium text-primary">{formatPrice(hi)}</span>
      </div>
    </div>
  );
}
