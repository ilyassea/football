"use client";

import Link from "next/link";
import { use, useMemo } from "react";
import { Heart } from "lucide-react";
import { WhySection } from "@/components/transfers/WhySection";
import { TransferCard } from "@/components/transfers/TransferCard";
import { MarketValueChart } from "@/components/charts/Charts";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { Badge, GlassCard, SectionHeading } from "@/components/ui/GlassCard";
import { getClub } from "@/data/clubs";
import { getCareerSpend, getRumoursByPlayer, getSimilarPlayers, getTransfersByPlayer } from "@/data";
import { getPlayer } from "@/data/players";
import { news } from "@/data/rumours";
import { formatDate, formatFee, formatHeight } from "@/lib/format";
import { POSITION_LABELS } from "@/lib/constants";
import { useFavorites } from "@/stores/favorites";

export default function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const player = getPlayer(id);
  const toggle = useFavorites((s) => s.togglePlayer);
  const isFav = useFavorites((s) => (player ? s.isFavoritePlayer(player.id) : false));

  const club = player ? getClub(player.currentClubId) : null;
  const history = useMemo(
    () => (player ? getTransfersByPlayer(player.id) : []),
    [player]
  );
  const similar = player ? getSimilarPlayers(player.id) : [];
  const playerRumours = player ? getRumoursByPlayer(player.id) : [];
  const playerNews = player ? news.filter((n) => n.playerId === player.id) : [];
  const careerSpend = player ? getCareerSpend(player.id) : 0;

  if (!player || !club) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Player not found</h1>
        <Link href="/" className="mt-4 inline-block text-[var(--accent)]">
          Back home
        </Link>
      </div>
    );
  }

  const latestTransfer = history[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="glass relative mb-8 overflow-hidden rounded-[2rem] p-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `linear-gradient(120deg, ${club.colors[0]}55, transparent 50%), linear-gradient(180deg, ${club.colors[1]}33, transparent)`,
          }}
        />
        <div className="relative grid gap-8 p-6 md:grid-cols-[auto_1fr_auto] md:p-10">
          <PlayerPhoto player={player} size={180} className="rounded-[2rem]" />
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge>{POSITION_LABELS[player.position]}</Badge>
              <Badge tone="info">#{player.shirtNumber ?? "—"}</Badge>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold md:text-6xl">
              {player.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[var(--text-muted)]">
              <Link href={`/clubs/${club.id}`} className="inline-flex items-center gap-2 hover:text-[var(--accent)]">
                <ClubLogo club={club} size={28} />
                {club.name}
              </Link>
              <span>·</span>
              <span>{player.nationality}</span>
              <span>·</span>
              <span>{player.age} yrs</span>
            </div>
            {player.aiSummary && (
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                <span className="font-semibold text-[var(--accent)]">AI summary · </span>
                {player.aiSummary}
              </p>
            )}
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <button
              type="button"
              onClick={() => toggle(player.id)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm"
            >
              <Heart className={`h-4 w-4 ${isFav ? "fill-rose-400 text-rose-400" : ""}`} />
              {isFav ? "Favorited" : "Favorite"}
            </button>
            <div className="rounded-3xl border border-[var(--border)] bg-black/20 px-5 py-4 text-right">
              <div className="text-xs uppercase tracking-wider text-[var(--text-dim)]">
                Market value
              </div>
              <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--accent)]">
                {formatFee(player.marketValue)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Info label="Height" value={formatHeight(player.height)} />
        <Info label="Preferred foot" value={player.preferredFoot} />
        <Info label="Contract until" value={formatDate(player.contractUntil)} />
        <Info label="Career transfer spend" value={formatFee(careerSpend)} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <GlassCard hover={false}>
            <SectionHeading title="Market value history" />
            <MarketValueChart data={player.marketValueHistory} />
          </GlassCard>

          <GlassCard hover={false}>
            <SectionHeading title="Season statistics" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat label="Apps" value={player.stats.appearances} />
              <Stat label="Goals" value={player.stats.goals} />
              <Stat label="Assists" value={player.stats.assists} />
              <Stat label="Rating" value={player.stats.rating} />
              <Stat label="Minutes" value={player.stats.minutesPlayed} />
              <Stat label="Yellow" value={player.stats.yellowCards} />
              <Stat label="Red" value={player.stats.redCards} />
              {player.stats.cleanSheets !== undefined && (
                <Stat label="Clean sheets" value={player.stats.cleanSheets} />
              )}
            </div>
          </GlassCard>

          <div>
            <SectionHeading title="Career timeline" />
            <div className="relative space-y-4 border-l border-emerald-500/30 pl-6">
              {player.career.map((stop) => {
                const c = getClub(stop.clubId);
                return (
                  <div key={`${stop.clubId}-${stop.from}`} className="relative">
                    <span className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full bg-emerald-400" />
                    <GlassCard className="p-4">
                      <div className="flex items-center gap-3">
                        <ClubLogo club={c} size={36} />
                        <div>
                          <div className="font-semibold">{c?.name}</div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {formatDate(stop.from)} — {stop.to ? formatDate(stop.to) : "Present"}
                            {stop.loan ? " · Loan" : ""}
                          </div>
                          <div className="mt-1 text-xs text-[var(--text-dim)]">
                            {stop.appearances} apps · {stop.goals} goals
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                );
              })}
            </div>
          </div>

          {latestTransfer && latestTransfer.fromClubId !== latestTransfer.toClubId && (
            <WhySection why={latestTransfer.why} playerName={player.name} />
          )}

          <div>
            <SectionHeading title="Complete transfer history" />
            <div className="grid gap-4">
              {history.length === 0 && (
                <p className="text-sm text-[var(--text-muted)]">No club-to-club transfers logged.</p>
              )}
              {history.map((t) => (
                <TransferCard key={t.id} transfer={t} />
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <GlassCard hover={false}>
            <SectionHeading title="Previous clubs" />
            <div className="space-y-2">
              {player.career.map((stop) => {
                const c = getClub(stop.clubId);
                return (
                  <Link
                    key={`${stop.clubId}-side`}
                    href={`/clubs/${stop.clubId}`}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border)] px-3 py-2"
                  >
                    <ClubLogo club={c} size={28} />
                    <span className="text-sm">{c?.name}</span>
                  </Link>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <SectionHeading title="Similar players" />
            <div className="space-y-3">
              {similar.map((p) => (
                <Link key={p.id} href={`/players/${p.slug}`} className="flex items-center gap-3">
                  <PlayerPhoto player={p} size={44} className="rounded-xl" />
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs text-[var(--text-dim)]">{formatFee(p.marketValue)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>

          {playerRumours.length > 0 && (
            <GlassCard hover={false}>
              <SectionHeading title="Transfer rumours" />
              <div className="space-y-3">
                {playerRumours.map((r) => {
                  const to = getClub(r.toClubId);
                  return (
                    <div key={r.id} className="rounded-xl border border-[var(--border)] p-3">
                      <div className="flex justify-between gap-2">
                        <span className="text-sm font-semibold">→ {to?.shortName}</span>
                        <span className="text-[var(--accent)]">{r.probability}%</span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{r.summary}</p>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          )}

          {playerNews.length > 0 && (
            <GlassCard hover={false}>
              <SectionHeading title="Related news" />
              <div className="space-y-3">
                {playerNews.map((n) => (
                  <div key={n.id}>
                    <div className="text-sm font-semibold">{n.title}</div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{n.summary}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </aside>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <GlassCard className="p-4" hover={false}>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </GlassCard>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-3 text-center">
      <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--accent)]">
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
    </div>
  );
}
