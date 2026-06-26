"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { notify } from "@/lib/notify";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CATEGORY_LABELS, formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

const FIELD_LABELS: Record<"is_featured" | "is_best_seller", string> = {
  is_featured: "Featured",
  is_best_seller: "Best Seller",
};

export function ProductsTable({ products }: { products: Product[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  // Local mirror of the server data so toggles update the UI instantly
  // (optimistic) and can be reverted if the request fails.
  const [rows, setRows] = useState<Product[]>(products);

  // Re-sync local state when the server sends fresh data (router.refresh()).
  // Adjusting state during render is React's recommended alternative to an
  // effect for "reset when a prop changes".
  const [prevProducts, setPrevProducts] = useState(products);
  if (products !== prevProducts) {
    setPrevProducts(products);
    setRows(products);
  }

  async function toggle(p: Product, field: "is_featured" | "is_best_seller") {
    const next = !p[field];
    setBusy(p.id);
    // Optimistic update — reflect the change immediately.
    setRows((prev) =>
      prev.map((r) => (r.id === p.id ? { ...r, [field]: next } : r))
    );

    try {
      const res = await fetch(`/api/products/${p.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: next }),
      });
      if (!res.ok) throw new Error(String(res.status));
      notify.success(
        `${FIELD_LABELS[field]} ${next ? "enabled" : "disabled"} for "${p.name}"`
      );
      router.refresh();
    } catch {
      // Revert the optimistic change on failure.
      setRows((prev) =>
        prev.map((r) => (r.id === p.id ? { ...r, [field]: p[field] } : r))
      );
      notify.error(
        `Couldn't update ${FIELD_LABELS[field].toLowerCase()} — please try again`
      );
    } finally {
      setBusy(null);
    }
  }

  async function remove(p: Product) {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    setBusy(p.id);
    try {
      const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(String(res.status));
      setRows((prev) => prev.filter((r) => r.id !== p.id));
      notify.success("Product deleted");
      router.refresh();
    } catch {
      notify.error("Delete failed — please try again");
    } finally {
      setBusy(null);
    }
  }

  if (rows.length === 0) {
    return (
      <p className="bg-surface border border-border p-10 text-center text-muted">
        No products yet.{" "}
        <Link href="/admin/products/new" className="text-secondary underline">
          Add your first product
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="bg-surface border border-border overflow-x-auto">
      <table className="w-full text-sm min-w-[720px]">
        <thead className="text-left text-muted border-b border-border">
          <tr>
            <th className="px-4 py-3 font-medium">Product</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Stock</th>
            <th className="px-4 py-3 font-medium">Featured</th>
            <th className="px-4 py-3 font-medium">Best Seller</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-9 bg-bg overflow-hidden shrink-0">
                    <ImageWithFallback
                      src={p.images?.[0] ?? ""}
                      alt={p.name}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-medium">{p.name}</span>
                </div>
              </td>
              <td className="px-4 py-3">{CATEGORY_LABELS[p.category]}</td>
              <td className="px-4 py-3">{formatPrice(p.price)}</td>
              <td className="px-4 py-3">
                {p.in_stock ? p.stock_count : "Sold out"}
              </td>
              <td className="px-4 py-3">
                <Toggle
                  on={p.is_featured}
                  disabled={busy === p.id}
                  onClick={() => toggle(p, "is_featured")}
                />
              </td>
              <td className="px-4 py-3">
                <Toggle
                  on={p.is_best_seller}
                  disabled={busy === p.id}
                  onClick={() => toggle(p, "is_best_seller")}
                />
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="p-1.5 hover:text-secondary"
                    aria-label="Edit"
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    onClick={() => remove(p)}
                    disabled={busy === p.id}
                    className="p-1.5 hover:text-sale"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Toggle({
  on,
  onClick,
  disabled,
}: {
  on: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative h-5 w-9 rounded-full transition-colors ${
        on ? "bg-secondary" : "bg-border"
      } disabled:opacity-50`}
      aria-pressed={on}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
          on ? "translate-x-4" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}
