import Link from "next/link";
import {
  Package,
  ShoppingCart,
  Clock,
  Banknote,
  Layers,
  Star,
} from "lucide-react";
import { StatsCard } from "@/components/admin/StatsCard";
import { ButtonLink } from "@/components/ui/Button";
import {
  getAllReviews,
  getCollections,
  getOrders,
  getProducts,
} from "@/lib/data";
import { formatPrice, formatDate } from "@/lib/utils";

export default async function AdminDashboard() {
  const [products, orders, collections, reviews] = await Promise.all([
    getProducts(),
    getOrders(),
    getCollections(),
    getAllReviews(),
  ]);

  const pending = orders.filter((o) => o.status === "pending").length;
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const recent = orders.slice(0, 10);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Dashboard</h1>
        <div className="flex gap-2">
          <ButtonLink href="/admin/products/new" size="sm">
            Add Product
          </ButtonLink>
          <ButtonLink href="/admin/orders" size="sm" variant="outline">
            View Orders
          </ButtonLink>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatsCard label="Products" value={products.length} icon={Package} />
        <StatsCard label="Collections" value={collections.length} icon={Layers} />
        <StatsCard label="Orders" value={orders.length} icon={ShoppingCart} />
        <StatsCard label="Pending" value={pending} icon={Clock} />
        <StatsCard label="Reviews" value={reviews.length} icon={Star} />
        <StatsCard label="Revenue" value={formatPrice(revenue)} icon={Banknote} />
      </div>

      <div className="bg-surface border border-border">
        <h2 className="font-serif text-xl px-5 py-4 border-b border-border">
          Recent Orders
        </h2>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-muted text-sm">
            No orders yet.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted border-b border-border">
              <tr>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((o) => (
                <tr key={o.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <Link href={`/admin/orders/${o.id}`} className="hover:text-secondary">
                      {o.customer_name}
                    </Link>
                  </td>
                  <td className="px-5 py-3">{formatPrice(o.total)}</td>
                  <td className="px-5 py-3 capitalize">{o.status}</td>
                  <td className="px-5 py-3 text-muted">
                    {formatDate(o.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
