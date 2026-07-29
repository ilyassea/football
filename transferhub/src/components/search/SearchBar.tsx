"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Filter, Search } from "lucide-react";
import type { Position, TransferType } from "@/lib/types";
import { leagues } from "@/data/leagues";
import { clubs } from "@/data/clubs";

const POSITIONS: Position[] = [
  "GK", "CB", "LB", "RB", "CDM", "CM", "CAM", "LW", "RW", "ST",
];

export function SearchBar({
  initialQuery = "",
  showFilters = true,
}: {
  initialQuery?: string;
  showFilters?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [league, setLeague] = useState("");
  const [club, setClub] = useState("");
  const [position, setPosition] = useState("");
  const [type, setType] = useState<TransferType | "all" | "">("");
  const [season, setSeason] = useState("");

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (league) params.set("league", league);
    if (club) params.set("club", club);
    if (position) params.set("position", position);
    if (type) params.set("type", type);
    if (season) params.set("season", season);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div className="w-full">
      <form
        onSubmit={submit}
        className="glass flex items-center gap-2 rounded-2xl p-2 pl-4"
      >
        <Search className="h-5 w-5 shrink-0 text-[var(--accent)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search players, clubs, leagues, countries…"
          className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-dim)]"
        />
        {showFilters && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text-muted)]"
          >
            <Filter className="h-3.5 w-3.5" />
            Filters
          </button>
        )}
        <button
          type="submit"
          className="h-10 shrink-0 rounded-xl bg-emerald-500 px-5 text-sm font-bold text-black transition hover:bg-emerald-400"
        >
          Search
        </button>
      </form>

      {open && showFilters && (
        <div className="mt-3 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 md:grid-cols-5">
          <Select
            label="League"
            value={league}
            onChange={setLeague}
            options={leagues.filter((l) => l.tier === 1).map((l) => ({ value: l.id, label: l.name }))}
          />
          <Select
            label="Club"
            value={club}
            onChange={setClub}
            options={clubs.map((c) => ({ value: c.id, label: c.name }))}
          />
          <Select
            label="Position"
            value={position}
            onChange={setPosition}
            options={POSITIONS.map((p) => ({ value: p, label: p }))}
          />
          <Select
            label="Type"
            value={type}
            onChange={(v) => setType(v as TransferType | "all" | "")}
            options={[
              { value: "permanent", label: "Permanent" },
              { value: "loan", label: "Loans" },
              { value: "free", label: "Free" },
            ]}
          />
          <Select
            label="Season"
            value={season}
            onChange={setSeason}
            options={[
              { value: "2025/26", label: "2025/26" },
              { value: "2024/25", label: "2024/25" },
              { value: "2023/24", label: "2023/24" },
              { value: "2022/23", label: "2022/23" },
            ]}
          />
        </div>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-xs">
      <span className="mb-1.5 block text-[var(--text-dim)]">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-2.5 text-sm outline-none"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
