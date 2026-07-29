import { NextResponse } from "next/server";
import { getProvider } from "@/lib/api/providers";
import { rateLimit } from "@/lib/auth";
import { db } from "@/data";

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const rl = rateLimit(`players:${ip}`, 60);
  if (!rl.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const q = searchParams.get("q");

  try {
    if (id) {
      const provider = getProvider();
      const player = await provider.getPlayer(id);
      if (!player) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json({ player });
    }
    if (q) {
      return NextResponse.json({ players: db.searchPlayers(q) });
    }
    return NextResponse.json({ players: db.players });
  } catch (error) {
    console.error("[api/players]", error);
    return NextResponse.json({ error: "Failed to load players" }, { status: 500 });
  }
}
