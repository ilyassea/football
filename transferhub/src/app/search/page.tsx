"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { TransferCard } from "@/components/transfers/TransferCard";
import { SearchBar } from "@/components/search/SearchBar";
import { SectionHeading } from "@/components/ui/GlassCard";
import { searchTransfers } from "@/data";
import type { Position, Transfer, TransferType } from "@/lib/types";
import { Suspense } from "react";

function SearchContent() {
  const params = useSearchParams();
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<Transfer[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [sortBy, setSortBy] = useState<"date" | "fee" | "trending" | "valueDiff">(
    (params.get("sort") as "date" | "fee" | "trending" | "valueDiff") || "date"
  );

  const filterKey = useMemo(
    () =>
      JSON.stringify({
        q: params.get("q"),
        league: params.get("league"),
        club: params.get("club"),
        position: params.get("position"),
        type: params.get("type"),
        season: params.get("season"),
        sortBy,
      }),
    [params, sortBy]
  );

  useEffect(() => {
    setPage(1);
  }, [filterKey]);

  useEffect(() => {
    const result = searchTransfers({
      query: params.get("q") ?? undefined,
      league: params.get("league") ?? undefined,
      club: params.get("club") ?? undefined,
      position: (params.get("position") as Position) || undefined,
      type: (params.get("type") as TransferType | "all") || undefined,
      season: params.get("season") ?? undefined,
      sortBy,
      sortDir: "desc",
      page,
      limit: 6,
    });
    setTotal(result.total);
    setHasMore(result.hasMore);
    setItems((prev) => (page === 1 ? result.data : [...prev, ...result.data]));
  }, [params, page, sortBy, filterKey]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="Search"
        title="Find every transfer"
        subtitle="Filter by player, club, league, country, position, season, fee type, loans, and free deals."
      />
      <SearchBar initialQuery={params.get("q") ?? ""} />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--text-muted)]">
          {total} result{total === 1 ? "" : "s"}
        </p>
        <label className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
          Sort
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as typeof sortBy);
            }}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2 text-sm"
          >
            <option value="date">Latest</option>
            <option value="fee">Highest fee</option>
            <option value="trending">Trending</option>
            <option value="valueDiff">vs market value</option>
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <TransferCard key={t.id} transfer={t} />
        ))}
      </div>

      {items.length === 0 && (
        <p className="mt-10 text-center text-[var(--text-muted)]">No transfers match these filters.</p>
      )}

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-black hover:bg-emerald-400"
          >
            Load more
          </button>
        </div>
      )}

      {page > 1 && !hasMore && (
        <p className="mt-6 text-center text-xs text-[var(--text-dim)]">End of results</p>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-[var(--text-muted)]">Loading search…</div>}>
      <SearchContent />
    </Suspense>
  );
}
