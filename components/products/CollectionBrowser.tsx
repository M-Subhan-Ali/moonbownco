"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { PriceRangeSlider } from "./PriceRangeSlider";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "name-asc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Alphabetical: A–Z" },
];

const COLUMN_OPTIONS = [2, 3, 4] as const;
type Columns = (typeof COLUMN_OPTIONS)[number];

const PAGE_SIZE = 12;

/** Maps a desktop column choice to a responsive grid class (mobile stays 2). */
const GRID_COLS: Record<Columns, string> = {
  2: "grid-cols-2 sm:grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
};

export function CollectionBrowser({
  products,
  emptyMessage = "No products found.",
}: {
  products: Product[];
  emptyMessage?: string;
}) {
  // Absolute price bounds derived once from the source list.
  const [floor, ceil] = useMemo(() => {
    if (products.length === 0) return [0, 0] as const;
    let lo = Infinity;
    let hi = -Infinity;
    for (const p of products) {
      if (p.price < lo) lo = p.price;
      if (p.price > hi) hi = p.price;
    }
    return [Math.floor(lo), Math.ceil(hi)] as const;
  }, [products]);

  const [range, setRange] = useState<[number, number]>([floor, ceil]);
  const [sort, setSort] = useState<SortKey>("featured");
  const [columns, setColumns] = useState<Columns>(4);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const priceTouched = range[0] !== floor || range[1] !== ceil;

  // Filter → sort. Memoized so unrelated re-renders don't recompute.
  const filteredSorted = useMemo(() => {
    const [lo, hi] = range;
    const out = products.filter((p) => p.price >= lo && p.price <= hi);
    switch (sort) {
      case "price-asc":
        out.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        out.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        out.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      case "name-asc":
        out.sort((a, b) => a.name.localeCompare(b.name));
        break;
      // "featured" keeps the incoming server order (curated / created_at desc).
      default:
        break;
    }
    return out;
  }, [products, range, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  // Any state change that shrinks the list should send the user back to page 1.
  function resetToFirstPage() {
    setPage(1);
  }

  function updateRange(next: [number, number]) {
    setRange(next);
    resetToFirstPage();
  }

  function clearFilters() {
    setRange([floor, ceil]);
    setSort("featured");
    resetToFirstPage();
  }

  if (products.length === 0) {
    return <p className="text-center text-muted py-16">{emptyMessage}</p>;
  }

  const sidebar = (
    <div className="space-y-8">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-lg">Price Range</h3>
          {priceTouched && (
            <button
              type="button"
              onClick={() => updateRange([floor, ceil])}
              className="text-xs uppercase tracking-wider text-secondary hover:underline"
            >
              Reset
            </button>
          )}
        </div>
        <PriceRangeSlider
          min={floor}
          max={ceil}
          value={range}
          onChange={updateRange}
        />
      </div>
    </div>
  );

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center gap-2 text-sm lg:hidden"
            aria-haspopup="dialog"
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
          <p className="hidden text-sm text-muted sm:block" aria-live="polite">
            {filteredSorted.length}{" "}
            {filteredSorted.length === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Column layout selector (desktop only) */}
          <div
            className="hidden items-center gap-1.5 md:flex"
            role="group"
            aria-label="Products per row"
          >
            {COLUMN_OPTIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColumns(c)}
                aria-pressed={columns === c}
                aria-label={`${c} columns`}
                className={cn(
                  "flex h-8 w-8 items-center justify-center border text-xs transition-colors",
                  columns === c
                    ? "border-secondary bg-secondary text-white"
                    : "border-border text-muted hover:border-secondary hover:text-secondary"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Sort */}
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Sort by</span>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  resetToFirstPage();
                }}
                className="appearance-none border border-border bg-surface py-1.5 pl-3 pr-8 text-sm focus:border-secondary focus:outline-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
          </label>
        </div>
      </div>

      <div className="flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">{sidebar}</aside>

        {/* Grid + pagination */}
        <div className="min-w-0 flex-1">
          {pageItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-muted">
                No products match the selected filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm uppercase tracking-wider text-secondary hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div
              className={cn(
                "grid gap-x-4 gap-y-10",
                GRID_COLS[columns]
              )}
            >
              {pageItems.map((p, i) => (
                <Reveal key={p.id} delay={(i % columns) * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav
              className="mt-12 flex items-center justify-center gap-2"
              aria-label="Pagination"
            >
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="border border-border px-3 py-1.5 text-sm disabled:opacity-40 enabled:hover:border-secondary"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === safePage ? "page" : undefined}
                  className={cn(
                    "h-9 w-9 border text-sm transition-colors",
                    n === safePage
                      ? "border-secondary bg-secondary text-white"
                      : "border-border hover:border-secondary"
                  )}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="border border-border px-3 py-1.5 text-sm disabled:opacity-40 enabled:hover:border-secondary"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute inset-y-0 left-0 flex w-80 max-w-[85%] flex-col bg-surface shadow-xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-serif text-xl">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{sidebar}</div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-primary py-3 text-sm uppercase tracking-wider text-white"
              >
                Show {filteredSorted.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
