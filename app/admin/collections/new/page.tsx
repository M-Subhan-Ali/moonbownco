import { CollectionForm } from "@/components/admin/CollectionForm";
import { getProducts } from "@/lib/data";

export default async function NewCollectionPage() {
  const products = await getProducts();
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">New Collection</h1>
      <CollectionForm products={products} />
    </div>
  );
}
