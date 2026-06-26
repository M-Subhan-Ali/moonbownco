"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { notify } from "@/lib/notify";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { cn, formatDate } from "@/lib/utils";
import type { Review } from "@/lib/types";

export function ProductReviews({
  productId,
  initialReviews,
}: {
  productId: string;
  initialReviews: Review[];
}) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const count = reviews.length;
  const average =
    count === 0 ? 0 : reviews.reduce((n, r) => n + r.rating, 0) / count;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_id: productId,
          author_name: form.get("name"),
          comment: form.get("comment"),
          rating,
        }),
      });
      if (!res.ok) throw new Error();
      const review = (await res.json()) as Review;
      setReviews((prev) => [review, ...prev]);
      setShowForm(false);
      setRating(5);
      notify.success("Thank you for your review!");
      (e.target as HTMLFormElement).reset();
    } catch {
      notify.error("Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  }

  const input =
    "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-secondary";

  return (
    <section className="mt-20">
      <div className="gold-divider mb-10" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl">Customer Reviews</h2>
          <div className="mt-2 flex items-center gap-3">
            <StarRating value={average} size={18} />
            <span className="text-sm text-muted">
              {count > 0
                ? `${average.toFixed(1)} out of 5 · ${count} review${
                    count > 1 ? "s" : ""
                  }`
                : "No reviews yet"}
            </span>
          </div>
        </div>
        <Button variant="outline" onClick={() => setShowForm((s) => !s)}>
          {showForm ? "Cancel" : "Write a Review"}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-10 space-y-4 border border-border bg-surface p-5 max-w-xl"
        >
          <div>
            <label className="block text-sm font-medium mb-1.5">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(0)}
                  aria-label={`${i} stars`}
                >
                  <Star
                    size={26}
                    className={cn(
                      "transition-colors",
                      (hover || rating) >= i ? "text-accent" : "text-border"
                    )}
                    fill={(hover || rating) >= i ? "currentColor" : "none"}
                  />
                </button>
              ))}
            </div>
          </div>
          <input name="name" required placeholder="Your name" className={input} />
          <textarea
            name="comment"
            required
            rows={4}
            placeholder="Share your experience…"
            className={input}
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? "Submitting…" : "Submit Review"}
          </Button>
        </form>
      )}

      {count === 0 ? (
        <p className="text-muted">
          Be the first to review this piece.
        </p>
      ) : (
        <ul className="space-y-6">
          {reviews.map((r) => (
            <li key={r.id} className="border-b border-border pb-6 last:border-0">
              <div className="flex items-center justify-between">
                <span className="font-medium">{r.author_name}</span>
                <span className="text-xs text-muted">
                  {formatDate(r.created_at)}
                </span>
              </div>
              <StarRating value={r.rating} size={14} className="mt-1" />
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {r.comment}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
