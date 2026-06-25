import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/data";
import { CATEGORY_LABELS } from "@/lib/utils";
import { SearchInput } from "./SearchInput";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  let results = await getProducts();
  if (query) {
    results = results.filter((p) => {
      const haystack = [
        p.name,
        p.description ?? "",
        CATEGORY_LABELS[p.category] ?? "",
        ...(p.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <SectionHeading eyebrow="Find Your Sparkle">Search</SectionHeading>
      <SearchInput initial={q} />
      <div className="mt-10">
        {query ? (
          <>
            <p className="mb-6 text-sm text-muted text-center">
              {results.length} result{results.length === 1 ? "" : "s"} for
              &ldquo;{q}&rdquo;
            </p>
            <ProductGrid
              products={results}
              emptyMessage={`No products match "${q}". Try another search.`}
            />
          </>
        ) : (
          <p className="text-center text-muted">
            Start typing to search our collection.
          </p>
        )}
      </div>
    </div>
  );
}
