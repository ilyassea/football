import { NextResponse } from "next/server";
import { getProvider } from "@/lib/api/providers";
import { rateLimit } from "@/lib/auth";
import type { SearchFilters } from "@/lib/types";

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const rl = rateLimit(`transfers:${ip}`, 60);
  if (!rl.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const filters: SearchFilters = {
    query: searchParams.get("q") ?? undefined,
    club: searchParams.get("club") ?? undefined,
    league: searchParams.get("league") ?? undefined,
    season: searchParams.get("season") ?? undefined,
    page: Number(searchParams.get("page") || 1),
    limit: Math.min(Number(searchParams.get("limit") || 12), 50),
    sortBy: (searchParams.get("sortBy") as SearchFilters["sortBy"]) || "date",
  };

  try {
    const provider = getProvider();
    const data = await provider.getTransfers(filters);
    return NextResponse.json(
      { provider: provider.name, ...((data as object) || {}) },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
          "X-RateLimit-Remaining": String(rl.remaining),
        },
      }
    );
  } catch (error) {
    console.error("[api/transfers]", error);
    return NextResponse.json({ error: "Failed to load transfers" }, { status: 500 });
  }
}
