import Link from "next/link";
import { TransferCard } from "@/components/transfers/TransferCard";
import { SectionHeading } from "@/components/ui/GlassCard";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { GlassCard, Badge } from "@/components/ui/GlassCard";
import { clubs } from "@/data/clubs";
import { leagues } from "@/data/leagues";
import { players } from "@/data/players";
import { rumours } from "@/data/rumours";
import {
  getBiggestTransfers,
  getConfirmedTransfers,
  getTrendingTransfers,
} from "@/data/transfers";
import { getPlayer } from "@/data/players";
import { getClub } from "@/data/clubs";
import { formatFee } from "@/lib/format";
import { ReliabilityBadge } from "@/components/ui/ReliabilityBadge";

export function HomeSections() {
  const trending = getTrendingTransfers(4);
  const biggest = getBiggestTransfers(4);
  const latest = getConfirmedTransfers().slice(0, 4);
  const featured = players.slice(0, 6);
  const popularClubs = clubs.slice(0, 8);
  const popularLeagues = leagues.filter((l) => l.tier === 1);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 md:px-6">
      <section>
        <SectionHeading
          eyebrow="Now"
          title="Trending transfers"
          subtitle="The deals fans are talking about right now — ranked by momentum, not just fee."
          action={
            <Link href="/search?sort=trending" className="text-sm font-semibold text-[var(--accent)]">
              View all →
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {trending.map((t) => (
            <TransferCard key={t.id} transfer={t} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Money"
          title="Biggest transfers"
          subtitle="Highest confirmed fees in the dataset — with market-value context."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {biggest.map((t) => (
            <TransferCard key={t.id} transfer={t} showWhyTeaser={false} />
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading eyebrow="Wire" title="Latest confirmed" />
          <div className="space-y-3">
            {latest.map((t) => {
              const player = getPlayer(t.playerId);
              const from = t.fromClubId ? getClub(t.fromClubId) : null;
              const to = getClub(t.toClubId);
              if (!player || !to) return null;
              return (
                <Link
                  key={t.id}
                  href={`/transfers/${t.id}`}
                  className="glass flex items-center gap-3 rounded-2xl p-3 transition hover:border-[var(--border-strong)]"
                >
                  <PlayerPhoto player={player} size={48} className="rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{player.name}</div>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                      <ClubLogo club={from} size={18} />
                      <span>→</span>
                      <ClubLogo club={to} size={18} />
                      <span className="text-[var(--accent)]">{formatFee(t.fee)}</span>
                    </div>
                  </div>
                  <Badge tone="success">Done</Badge>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Smoke"
            title="Transfer rumours"
            action={
              <Link href="/rumours" className="text-sm font-semibold text-[var(--accent)]">
                Desk →
              </Link>
            }
          />
          <div className="space-y-3">
            {rumours.slice(0, 5).map((r) => {
              const player = getPlayer(r.playerId);
              const to = getClub(r.toClubId);
              const top = r.sources[0];
              if (!player || !to) return null;
              return (
                <GlassCard key={r.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold">
                        {player.name} → {to.shortName}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                        {r.summary}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--accent)]">
                        {r.probability}%
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                        {r.status}
                      </div>
                    </div>
                  </div>
                  {top && (
                    <div className="mt-3">
                      <ReliabilityBadge level={top.reliability} />
                    </div>
                  )}
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Stars" title="Featured players" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {featured.map((p) => {
            const club = getClub(p.currentClubId);
            return (
              <Link key={p.id} href={`/players/${p.slug}`} className="glass rounded-3xl p-3 text-center transition hover:-translate-y-1">
                <PlayerPhoto player={p} size={96} className="mx-auto rounded-2xl" />
                <div className="mt-3 text-sm font-bold">{p.name}</div>
                <div className="mt-1 flex items-center justify-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <ClubLogo club={club} size={16} />
                  {formatFee(p.marketValue)}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Clubs" title="Popular clubs" />
          <div className="grid grid-cols-2 gap-3">
            {popularClubs.map((c) => (
              <Link
                key={c.id}
                href={`/clubs/${c.id}`}
                className="glass flex items-center gap-3 rounded-2xl p-3 transition hover:border-[var(--border-strong)]"
              >
                <ClubLogo club={c} size={40} />
                <div>
                  <div className="text-sm font-semibold">{c.name}</div>
                  <div className="text-xs text-[var(--text-dim)]">
                    Net {formatFee(c.netSpendSeason)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Competitions" title="Popular leagues" />
          <div className="space-y-3">
            {popularLeagues.map((l) => (
              <Link
                key={l.id}
                href={`/search?league=${l.id}`}
                className="glass flex items-center justify-between rounded-2xl p-4 transition hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="font-semibold">{l.name}</div>
                  <div className="text-xs text-[var(--text-dim)]">
                    {l.country} · {l.season}
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                  {l.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
