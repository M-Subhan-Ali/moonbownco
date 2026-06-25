import { notFound } from "next/navigation";
import { CollectionForm } from "@/components/admin/CollectionForm";
import { getCollectionById, getProducts } from "@/lib/data";

export default async function EditCollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [collection, products] = await Promise.all([
    getCollectionById(id),
    getProducts(),
  ]);
  if (!collection) notFound();

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">Edit Collection</h1>
      <CollectionForm collection={collection} products={products} />
    </div>
  );
}
