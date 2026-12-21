import { NextRequest, NextResponse } from "next/server";
import { getPrivateLetter } from "@/lib/recipients";
import { isUnlocked } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const preview = process.env.NODE_ENV === "development" && request.nextUrl.searchParams.get("preview") === "1";
  const letter = getPrivateLetter(slug);
  if (!letter) return NextResponse.json({ error: "Recipient not found" }, { status: 404 });
  if (!preview && !isUnlocked()) return NextResponse.json({ error: "This letter is still sealed." }, { status: 403 });
  return NextResponse.json({ letter, preview }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
}
