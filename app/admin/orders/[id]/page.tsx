import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getOrderById } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-secondary"
      >
        <ArrowLeft size={16} /> Back to orders
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Order Detail</h1>
        <span className="capitalize text-sm bg-bg border border-border px-3 py-1">
          {order.status}
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="bg-surface border border-border p-5 space-y-2 text-sm">
          <h2 className="font-serif text-lg mb-2">Customer</h2>
          <p><span className="text-muted">Name:</span> {order.customer_name}</p>
          <p><span className="text-muted">Phone:</span> {order.customer_phone}</p>
          {order.customer_email && (
            <p><span className="text-muted">Email:</span> {order.customer_email}</p>
          )}
          <p><span className="text-muted">Address:</span> {order.customer_address}</p>
          <p><span className="text-muted">City:</span> {order.city}</p>
          <p>
            <span className="text-muted">Payment:</span>{" "}
            {order.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer"}
          </p>
          {order.notes && (
            <p><span className="text-muted">Notes:</span> {order.notes}</p>
          )}
        </section>

        <section className="bg-surface border border-border p-5">
          <h2 className="font-serif text-lg mb-3">Items</h2>
          <ul className="divide-y divide-border text-sm">
            {order.items.map((i, idx) => (
              <li key={idx} className="flex justify-between py-2">
                <span>
                  {i.name} × {i.quantity}
                </span>
                <span>{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-border mt-2 pt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </section>
      </div>
    </div>
  );
}
