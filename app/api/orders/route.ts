import { NextRequest, NextResponse } from "next/server";
import { createOrder, getOrders } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders = await getOrders();
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (
    !body.customer_name ||
    !body.customer_phone ||
    !body.customer_address ||
    !body.city ||
    !Array.isArray(body.items) ||
    body.items.length === 0
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  const order = await createOrder(body);
  return NextResponse.json(order, { status: 201 });
}
