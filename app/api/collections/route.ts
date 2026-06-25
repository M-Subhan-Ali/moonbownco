import { NextRequest, NextResponse } from "next/server";
import { createCollection, getCollections } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  return NextResponse.json(await getCollections());
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const collection = await createCollection(body);
  return NextResponse.json(collection, { status: 201 });
}
