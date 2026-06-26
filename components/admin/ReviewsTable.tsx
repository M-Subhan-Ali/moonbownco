"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { notify } from "@/lib/notify";
import { StarRating } from "@/components/ui/StarRating";
import { formatDate } from "@/lib/utils";
import type { Review } from "@/lib/types";

export function ReviewsTable({
  reviews,
  productNames,
}: {
  reviews: Review[];
  productNames: Record<string, string>;
}) {
  const router = useRouter();

  async function remove(id: string) {
    if (!confirm("Delete this review?")) return;
    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify.success("Review deleted");
      router.refresh();
    } else {
      notify.error("Delete failed");
    }
  }

  if (reviews.length === 0) {
    return (
      <p className="bg-surface border border-border p-10 text-center text-muted">
        No reviews yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {reviews.map((r) => (
        <div
          key={r.id}
          className="bg-surface border border-border p-4 flex gap-4"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-medium">{r.author_name}</span>
              <StarRating value={r.rating} size={13} />
              <span className="text-xs text-muted">
                on {productNames[r.product_id] ?? "Unknown product"}
              </span>
              <span className="text-xs text-muted">
                · {formatDate(r.created_at)}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-muted">{r.comment}</p>
          </div>
          <button
            onClick={() => remove(r.id)}
            className="p-1.5 text-muted hover:text-sale self-start"
            aria-label="Delete review"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
