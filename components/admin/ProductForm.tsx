"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { ImageUploader } from "./ImageUploader";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import type { Category, Product } from "@/lib/types";

const categories: { value: Category; label: string }[] = [
  { value: "necklaces", label: "Necklaces" },
  { value: "rings", label: "Rings" },
  { value: "bridal-sets", label: "Bridal Sets" },
  { value: "other", label: "Other" },
];

const input =
  "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-secondary";
const label = "block text-sm font-medium mb-1.5";

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const editing = Boolean(product);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(editing);
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [compareAt, setCompareAt] = useState(
    product?.compare_at_price != null ? String(product.compare_at_price) : ""
  );
  const [category, setCategory] = useState<Category>(
    product?.category ?? "necklaces"
  );
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [inStock, setInStock] = useState(product?.in_stock ?? true);
  const [stockCount, setStockCount] = useState(String(product?.stock_count ?? 0));
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false);
  const [isBestSeller, setIsBestSeller] = useState(
    product?.is_best_seller ?? false
  );
  const [tags, setTags] = useState((product?.tags ?? []).join(", "));
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name,
      slug: slug || slugify(name),
      description,
      price: Number(price) || 0,
      compare_at_price: compareAt ? Number(compareAt) : null,
      category,
      images,
      in_stock: inStock,
      stock_count: Number(stockCount) || 0,
      is_featured: isFeatured,
      is_best_seller: isBestSeller,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const res = await fetch(
      editing ? `/api/products/${product!.id}` : "/api/products",
      {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    setSaving(false);
    if (res.ok) {
      notify.success(editing ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } else {
      notify.error("Save failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <div>
        <label className={label}>Product Name</label>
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
      </div>

      <div>
        <label className={label}>Description</label>
        <textarea
          className={input}
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Price (PKR)</label>
          <input
            className={input}
            type="number"
            min="0"
            step="0.01"
            value={price}
            required
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div>
          <label className={label}>Compare-At Price (PKR)</label>
          <input
            className={input}
            type="number"
            min="0"
            step="0.01"
            value={compareAt}
            onChange={(e) => setCompareAt(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Category</label>
          <select
            className={input}
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>Stock Count</label>
          <input
            className={input}
            type="number"
            min="0"
            value={stockCount}
            onChange={(e) => setStockCount(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={label}>Images</label>
        <ImageUploader value={images} onChange={setImages} />
      </div>

      <div>
        <label className={label}>Tags (comma-separated)</label>
        <input
          className={input}
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="gold, gift, new"
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <Checkbox label="In Stock" checked={inStock} onChange={setInStock} />
        <Checkbox label="Featured" checked={isFeatured} onChange={setIsFeatured} />
        <Checkbox
          label="Best Seller"
          checked={isBestSeller}
          onChange={setIsBestSeller}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : editing ? "Update Product" : "Create Product"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

function Checkbox({
  label: text,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[var(--color-secondary)]"
      />
      {text}
    </label>
  );
}
