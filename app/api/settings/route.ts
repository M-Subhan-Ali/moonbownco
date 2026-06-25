import { NextRequest, NextResponse } from "next/server";
import { getSettings, updateSettings } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  return NextResponse.json(await getSettings());
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as Record<string, string>;
  const settings = await updateSettings(body);
  return NextResponse.json(settings);
}
