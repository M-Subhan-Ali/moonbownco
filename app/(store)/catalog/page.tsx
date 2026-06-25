import type { Metadata } from "next";
import { SectionHeading } from "@/components/home/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Browse the full Moonbow & Co jewelry collection.",
};

export default async function CatalogPage() {
  const products = await getProducts();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <SectionHeading>All Products</SectionHeading>
      <ProductGrid products={products} />
    </div>
  );
}
