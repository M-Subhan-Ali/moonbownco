"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { CATEGORY_LABELS, formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductsTable({ products }: { products: Product[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  async function toggle(p: Product, field: "is_featured" | "is_best_seller") {
    setBusy(p.id);
    await fetch(`/api/products/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    setBusy(null);
    router.refresh();
  }

  async function remove(p: Product) {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    setBusy(p.id);
    const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
    setBusy(null);
    if (res.ok) {
      toast.success("Product deleted");
      router.refresh();
    } else {
      toast.error("Delete failed");
    }
  }

  if (products.length === 0) {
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
          {products.map((p) => (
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
