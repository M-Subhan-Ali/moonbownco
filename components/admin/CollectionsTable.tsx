"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, ExternalLink } from "lucide-react";
import { notify } from "@/lib/notify";
import type { Collection } from "@/lib/types";

export function CollectionsTable({
  collections,
}: {
  collections: Collection[];
}) {
  const router = useRouter();

  async function remove(c: Collection) {
    if (!confirm(`Delete collection "${c.name}"?`)) return;
    const res = await fetch(`/api/collections/${c.id}`, { method: "DELETE" });
    if (res.ok) {
      notify.success("Collection deleted");
      router.refresh();
    } else {
      notify.error("Delete failed");
    }
  }

  if (collections.length === 0) {
    return (
      <p className="bg-surface border border-border p-10 text-center text-muted">
        No collections yet.{" "}
        <Link href="/admin/collections/new" className="text-secondary underline">
          Create one
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="bg-surface border border-border divide-y divide-border">
      {collections.map((c) => (
        <div key={c.id} className="flex items-center gap-4 p-4">
          <div className="flex-1 min-w-0">
            <p className="font-medium">{c.name}</p>
            <p className="text-xs text-muted">
              /collections/{c.slug} · {c.product_ids.length} products
              {c.is_featured && " · Featured"}
            </p>
          </div>
          <Link
            href={`/collections/${c.slug}`}
            target="_blank"
            className="p-1.5 text-muted hover:text-secondary"
            aria-label="View"
          >
            <ExternalLink size={16} />
          </Link>
          <Link
            href={`/admin/collections/${c.id}/edit`}
            className="p-1.5 hover:text-secondary"
            aria-label="Edit"
          >
            <Pencil size={16} />
          </Link>
          <button
            onClick={() => remove(c)}
            className="p-1.5 hover:text-sale"
            aria-label="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
