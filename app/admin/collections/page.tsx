import { ButtonLink } from "@/components/ui/Button";
import { CollectionsTable } from "@/components/admin/CollectionsTable";
import { getCollections } from "@/lib/data";

export default async function AdminCollectionsPage() {
  const collections = await getCollections();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Collections</h1>
        <ButtonLink href="/admin/collections/new" size="sm">
          New Collection
        </ButtonLink>
      </div>
      <p className="text-muted text-sm">
        Group products into curated collections (like The Chroma Collection).
        Featured collections appear on the homepage.
      </p>
      <CollectionsTable collections={collections} />
    </div>
  );
}
