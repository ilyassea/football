import { NextResponse } from "next/server";
import { getProvider } from "@/lib/api/providers";
import { rateLimit } from "@/lib/auth";
import { db } from "@/data";

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const rl = rateLimit(`clubs:${ip}`, 60);
  if (!rl.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const q = searchParams.get("q");

  try {
    if (id) {
      const provider = getProvider();
      const club = await provider.getClub(id);
      if (!club) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ club });
    }
    if (q) return NextResponse.json({ clubs: db.searchClubs(q) });
    return NextResponse.json({ clubs: db.clubs });
  } catch (error) {
    console.error("[api/clubs]", error);
    return NextResponse.json({ error: "Failed to load clubs" }, { status: 500 });
  }
}
