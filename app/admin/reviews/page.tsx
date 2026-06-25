import { ReviewsTable } from "@/components/admin/ReviewsTable";
import { getAllReviews, getProducts } from "@/lib/data";

export default async function AdminReviewsPage() {
  const [reviews, products] = await Promise.all([
    getAllReviews(),
    getProducts(),
  ]);
  const productNames = Object.fromEntries(products.map((p) => [p.id, p.name]));

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">Reviews</h1>
      <p className="text-muted text-sm">
        Customer reviews across all products. Remove any that are inappropriate.
      </p>
      <ReviewsTable reviews={reviews} productNames={productNames} />
    </div>
  );
}
