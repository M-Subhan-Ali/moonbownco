import { NextRequest, NextResponse } from "next/server";
import { createReview, getReviews } from "@/lib/data";

export async function GET(req: NextRequest) {
  const productId = req.nextUrl.searchParams.get("product_id");
  if (!productId) {
    return NextResponse.json({ error: "product_id required" }, { status: 400 });
  }
  return NextResponse.json(await getReviews(productId));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (
    !body.product_id ||
    !body.author_name ||
    !body.comment ||
    !body.rating
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }
  const review = await createReview(body);
  return NextResponse.json(review, { status: 201 });
}
