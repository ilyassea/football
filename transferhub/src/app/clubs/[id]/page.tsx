"use client";

import Link from "next/link";
import { use } from "react";
import { Heart } from "lucide-react";
import { TransferCard } from "@/components/transfers/TransferCard";
import { TransferFeeChart, NetSpendChart } from "@/components/charts/Charts";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { GlassCard, SectionHeading } from "@/components/ui/GlassCard";
import {
  getClubArrivals,
  getClubDepartures,
  getMostExpensiveSigning,
  getPlayersByClub,
} from "@/data";
import { getClub } from "@/data/clubs";
import { getLeague } from "@/data/leagues";
import { getPlayer } from "@/data/players";
import { formatFee } from "@/lib/format";
import { useFavorites } from "@/stores/favorites";

export default function ClubPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const club = getClub(id);
  const toggle = useFavorites((s) => s.toggleClub);
  const isFav = useFavorites((s) => (club ? s.isFavoriteClub(club.id) : false));

  if (!club) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Club not found</h1>
      </div>
    );
  }

  const league = getLeague(club.leagueId);
  const squad = getPlayersByClub(club.id);
  const arrivals = getClubArrivals(club.id);
  const departures = getClubDepartures(club.id);
  const mostExpensive = getMostExpensiveSigning(club.id);
  const feeChart = arrivals
    .filter((t) => (t.fee ?? 0) > 0)
    .map((t) => ({
      name: getPlayer(t.playerId)?.name.split(" ").slice(-1)[0] ?? "?",
      fee: t.fee ?? 0,
    }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="glass mb-8 overflow-hidden rounded-[2rem]">
        <div
          className="relative p-6 md:p-10"
          style={{
            background: `linear-gradient(135deg, ${club.colors[0]}66, ${club.colors[1]}22 55%, transparent)`,
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-center gap-5">
              <ClubLogo club={club} size={96} />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                  {league?.name}
                </p>
                <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold md:text-6xl">
                  {club.name}
                </h1>
                <p className="mt-2 text-[var(--text-muted)]">
                  {club.stadium} · {club.city}, {club.country} · Est. {club.founded}
                </p>
                <p className="mt-1 text-sm text-[var(--text-dim)]">Coach: {club.coach}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggle(club.id)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-black/20 px-4 py-2 text-sm backdrop-blur"
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-rose-400 text-rose-400" : ""}`} />
              {isFav ? "Following" : "Follow club"}
            </button>
          </div>
        </div>
      </div>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Metric label="Squad value" value={formatFee(club.squadValue)} />
        <Metric label="Net spend" value={formatFee(club.netSpendSeason)} />
        <Metric label="Total spending" value={formatFee(club.totalSpendingSeason)} />
        <Metric label="Total income" value={formatFee(club.totalIncomeSeason)} />
        <Metric
          label="Most expensive"
          value={
            mostExpensive
              ? `${getPlayer(mostExpensive.playerId)?.name.split(" ").slice(-1)[0]} · ${formatFee(mostExpensive.fee)}`
              : "—"
          }
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <GlassCard hover={false}>
            <SectionHeading title="Transfer spending" />
            {feeChart.length > 0 ? (
              <TransferFeeChart data={feeChart} />
            ) : (
              <p className="text-sm text-[var(--text-muted)]">No paid arrivals in dataset.</p>
            )}
          </GlassCard>

          <GlassCard hover={false}>
            <SectionHeading title="Spend vs income (season model)" />
            <NetSpendChart
              data={[
                { label: "Window", spend: club.totalSpendingSeason, income: club.totalIncomeSeason },
                {
                  label: "Projected",
                  spend: club.totalSpendingSeason * 0.85,
                  income: club.totalIncomeSeason * 1.05,
                },
              ]}
            />
          </GlassCard>

          <div>
            <SectionHeading title="Arrivals" />
            <div className="grid gap-4">
              {arrivals.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">No arrivals logged.</p>
              )}
              {arrivals.map((t) => (
                <TransferCard key={t.id} transfer={t} />
              ))}
            </div>
          </div>

          <div>
            <SectionHeading title="Departures" />
            <div className="grid gap-4">
              {departures.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">No departures logged.</p>
              )}
              {departures.map((t) => (
                <TransferCard key={t.id} transfer={t} showWhyTeaser={false} />
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <GlassCard hover={false}>
            <SectionHeading title="Squad" subtitle="Players in the TransferHub dataset" />
            <div className="space-y-3">
              {squad.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">No squad players in demo data.</p>
              )}
              {squad.map((p) => (
                <Link
                  key={p.id}
                  href={`/players/${p.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <PlayerPhoto player={p} size={40} className="rounded-xl" />
                    <div>
                      <div className="text-sm font-semibold">{p.name}</div>
                      <div className="text-xs text-[var(--text-dim)]">
                        {p.position} · #{p.shirtNumber ?? "—"}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[var(--accent)]">
                    {formatFee(p.marketValue)}
                  </span>
                </Link>
              ))}
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <SectionHeading title="Club facts" />
            <div className="space-y-2 text-sm">
              <Row label="Stadium capacity" value={club.stadiumCapacity.toLocaleString()} />
              <Row label="League" value={league?.name ?? "—"} />
              <Row label="Country" value={club.country} />
              <Row label="Coach" value={club.coach} />
            </div>
          </GlassCard>
        </aside>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <GlassCard className="p-4" hover={false}>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
      <div className="mt-1 text-sm font-bold">{value}</div>
    </GlassCard>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[var(--border)] py-2">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
