import Link from "next/link";
import { GlassCard, SectionHeading, Badge } from "@/components/ui/GlassCard";
import { ReliabilityBadge } from "@/components/ui/ReliabilityBadge";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { rumours } from "@/data/rumours";
import { getPlayer } from "@/data/players";
import { getClub } from "@/data/clubs";
import { formatFee, formatDate } from "@/lib/format";

export const metadata = { title: "Transfer rumours" };

export default function RumoursPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="Rumours desk"
        title="Smoke, fire, and reliability scores"
        subtitle="Every rumour carries a probability and source confidence — so you know what’s noise."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {rumours.map((r) => {
          const player = getPlayer(r.playerId);
          const from = getClub(r.fromClubId);
          const to = getClub(r.toClubId);
          if (!player || !from || !to) return null;
          return (
            <GlassCard key={r.id} className="p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PlayerPhoto player={player} size={56} className="rounded-2xl" />
                  <div>
                    <Link
                      href={`/players/${player.slug}`}
                      className="font-[family-name:var(--font-display)] text-lg font-bold hover:text-[var(--accent)]"
                    >
                      {player.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                      <ClubLogo club={from} size={18} />
                      <span>→</span>
                      <ClubLogo club={to} size={18} />
                      <span>{formatFee(r.feeEstimate)}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--accent)]">
                    {r.probability}%
                  </div>
                  <Badge
                    tone={
                      r.status === "hot"
                        ? "danger"
                        : r.status === "denied"
                          ? "default"
                          : "warning"
                    }
                  >
                    {r.status}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{r.summary}</p>
              {r.why?.summary && (
                <div className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Why it might happen
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{r.why.summary}</p>
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {r.sources.map((s) => (
                    <ReliabilityBadge key={s.name} level={s.reliability} />
                  ))}
                </div>
                <span className="text-xs text-[var(--text-dim)]">
                  Updated {formatDate(r.updatedAt, "relative")}
                </span>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
