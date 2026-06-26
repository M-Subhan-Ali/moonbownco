"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { formatPrice, formatDate } from "@/lib/utils";
import type { Order, OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export function OrdersTable({ orders }: { orders: Order[] }) {
  const router = useRouter();

  async function changeStatus(id: string, status: OrderStatus) {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify.success("Status updated");
      router.refresh();
    } else {
      notify.error("Update failed");
    }
  }

  if (orders.length === 0) {
    return (
      <p className="bg-surface border border-border p-10 text-center text-muted">
        No orders yet.
      </p>
    );
  }

  return (
    <div className="bg-surface border border-border overflow-x-auto">
      <table className="w-full text-sm min-w-[760px]">
        <thead className="text-left text-muted border-b border-border">
          <tr>
            <th className="px-4 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Phone</th>
            <th className="px-4 py-3 font-medium">Items</th>
            <th className="px-4 py-3 font-medium">Total</th>
            <th className="px-4 py-3 font-medium">Payment</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3">
                <Link
                  href={`/admin/orders/${o.id}`}
                  className="font-medium hover:text-secondary"
                >
                  {o.customer_name}
                </Link>
              </td>
              <td className="px-4 py-3">{o.customer_phone}</td>
              <td className="px-4 py-3">
                {o.items.reduce((n, i) => n + i.quantity, 0)}
              </td>
              <td className="px-4 py-3">{formatPrice(o.total)}</td>
              <td className="px-4 py-3 uppercase text-xs">
                {o.payment_method === "cod" ? "COD" : "Bank"}
              </td>
              <td className="px-4 py-3">
                <select
                  value={o.status}
                  onChange={(e) =>
                    changeStatus(o.id, e.target.value as OrderStatus)
                  }
                  className="border border-border bg-bg px-2 py-1 text-xs capitalize outline-none"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-3 text-muted">
                {formatDate(o.created_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
