import { OrdersTable } from "@/components/admin/OrdersTable";
import { getOrders } from "@/lib/data";

export default async function AdminOrdersPage() {
  const orders = await getOrders();
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">Orders</h1>
      <OrdersTable orders={orders} />
    </div>
  );
}
