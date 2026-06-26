import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/home/SectionHeading";
import { CollectionBrowser } from "@/components/products/CollectionBrowser";
import {
  getCollectionBySlug,
  getCollectionProducts,
  getProducts,
} from "@/lib/data";
import { CATEGORY_LABELS } from "@/lib/utils";

const CATEGORIES = ["necklaces", "rings", "bridal-sets", "other"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (CATEGORIES.includes(category)) {
    const label = CATEGORY_LABELS[category] ?? "Collection";
    return { title: label, description: `Shop ${label} from Moonbow & Co.` };
  }
  const collection = await getCollectionBySlug(category);
  if (collection) {
    return {
      title: collection.name,
      description: collection.description ?? `Shop ${collection.name}.`,
    };
  }
  return { title: "Collection" };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  // 1) Fixed category
  if (CATEGORIES.includes(category)) {
    const products = await getProducts({ category });
    const label = CATEGORY_LABELS[category] ?? "Collection";
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <SectionHeading eyebrow="Collection">{label}</SectionHeading>
        <CollectionBrowser
          products={products}
          emptyMessage={`No ${label.toLowerCase()} yet — check back soon.`}
        />
      </div>
    );
  }

  // 2) Custom collection
  const collection = await getCollectionBySlug(category);
  if (!collection) notFound();

  const products = await getCollectionProducts(collection);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <SectionHeading eyebrow="Curated Collection">
        {collection.name}
      </SectionHeading>
      {collection.description && (
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-muted">
          {collection.description}
        </p>
      )}
      <CollectionBrowser
        products={products}
        emptyMessage="This collection is being curated — check back soon."
      />
    </div>
  );
}
