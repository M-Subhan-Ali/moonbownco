"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { ImageUploader } from "./ImageUploader";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { slugify, CATEGORY_LABELS } from "@/lib/utils";
import type { Collection, Product } from "@/lib/types";

const input =
  "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-secondary";
const label = "block text-sm font-medium mb-1.5";

export function CollectionForm({
  collection,
  products,
}: {
  collection?: Collection;
  products: Product[];
}) {
  const router = useRouter();
  const editing = Boolean(collection);

  const [name, setName] = useState(collection?.name ?? "");
  const [slug, setSlug] = useState(collection?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(editing);
  const [description, setDescription] = useState(collection?.description ?? "");
  const [image, setImage] = useState<string[]>(
    collection?.image ? [collection.image] : []
  );
  const [isFeatured, setIsFeatured] = useState(collection?.is_featured ?? false);
  const [selected, setSelected] = useState<string[]>(
    collection?.product_ids ?? []
  );
  const [saving, setSaving] = useState(false);

  function toggleProduct(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name,
      slug: slug || slugify(name),
      description,
      image: image[0] ?? null,
      is_featured: isFeatured,
      product_ids: selected,
    };
    const res = await fetch(
      editing ? `/api/collections/${collection!.id}` : "/api/collections",
      {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    setSaving(false);
    if (res.ok) {
      notify.success(editing ? "Collection updated" : "Collection created");
      router.push("/admin/collections");
      router.refresh();
    } else {
      notify.error("Save failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-3xl">
      <div>
        <label className={label}>Collection Name</label>
        <input
          className={input}
          value={name}
          required
          onChange={(e) => {
            setName(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
        />
      </div>
      <div>
        <label className={label}>Slug</label>
        <input
          className={input}
          value={slug}
          onChange={(e) => {
            setSlug(e.target.value);
            setSlugTouched(true);
          }}
        />
        <p className="mt-1 text-xs text-muted">
          URL: /collections/{slug || slugify(name) || "your-slug"}
        </p>
      </div>
      <div>
        <label className={label}>Description</label>
        <textarea
          className={input}
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div>
        <label className={label}>Cover Image</label>
        <ImageUploader value={image} onChange={(urls) => setImage(urls.slice(-1))} />
      </div>

      <div>
        <label className={label}>
          Products in this collection ({selected.length} selected)
        </label>
        <div className="max-h-80 overflow-y-auto border border-border divide-y divide-border">
          {products.map((p) => (
            <label
              key={p.id}
              className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-bg"
            >
              <input
                type="checkbox"
                checked={selected.includes(p.id)}
                onChange={() => toggleProduct(p.id)}
                className="h-4 w-4 accent-[var(--color-secondary)]"
              />
              <span className="relative h-9 w-8 bg-bg overflow-hidden shrink-0">
                <ImageWithFallback
                  src={p.images?.[0] ?? ""}
                  alt={p.name}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="flex-1">{p.name}</span>
              <span className="text-xs text-muted">
                {CATEGORY_LABELS[p.category]}
              </span>
            </label>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
          className="h-4 w-4 accent-[var(--color-secondary)]"
        />
        Feature on homepage
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={saving}>
          {saving
            ? "Saving…"
            : editing
            ? "Update Collection"
            : "Create Collection"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/collections")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
