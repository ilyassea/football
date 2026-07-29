import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WhySection } from "@/components/transfers/WhySection";
import { TransferCard } from "@/components/transfers/TransferCard";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { Badge, GlassCard, SectionHeading } from "@/components/ui/GlassCard";
import { ReliabilityBadge } from "@/components/ui/ReliabilityBadge";
import { getClub } from "@/data/clubs";
import { getPlayer } from "@/data/players";
import { getTransfer, getConfirmedTransfers } from "@/data/transfers";
import { formatDate, formatFee, formatValueDiff } from "@/lib/format";
import { POSITION_LABELS } from "@/lib/constants";

export function generateStaticParams() {
  return getConfirmedTransfers().map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const transfer = getTransfer(id);
  const player = transfer ? getPlayer(transfer.playerId) : null;
  return {
    title: player ? `${player.name} transfer` : "Transfer",
    description: transfer?.description,
  };
}

export default async function TransferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transfer = getTransfer(id);
  if (!transfer) notFound();

  const player = getPlayer(transfer.playerId);
  const from = transfer.fromClubId ? getClub(transfer.fromClubId) : null;
  const to = getClub(transfer.toClubId);
  if (!player || !to) notFound();

  const valueDiff = formatValueDiff(transfer.fee, transfer.marketValueAtTransfer);
  const related = getConfirmedTransfers()
    .filter((t) => t.id !== transfer.id && t.toClubId === transfer.toClubId)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[var(--text-dim)]">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/search">Transfers</Link>
        <span>/</span>
        <span className="text-[var(--text)]">{player.name}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <GlassCard className="overflow-hidden p-0" hover={false}>
            <div className="pitch-gradient border-b border-[var(--border)] p-6 md:p-8">
              <div className="flex flex-wrap items-start gap-5">
                <PlayerPhoto player={player} size={120} className="rounded-3xl" />
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge tone="success">{transfer.status}</Badge>
                    <Badge>{transfer.type.replaceAll("_", " ")}</Badge>
                    <Badge tone="info">{transfer.season}</Badge>
                  </div>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-5xl">
                    <Link href={`/players/${player.slug}`} className="hover:text-[var(--accent)]">
                      {player.name}
                    </Link>
                  </h1>
                  <p className="mt-2 text-[var(--text-muted)]">
                    {POSITION_LABELS[player.position]} · {player.nationality}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-wider text-[var(--text-dim)]">Fee</div>
                  <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-[var(--accent)]">
                    {formatFee(transfer.fee, transfer.feeCurrency)}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-black/20 p-5">
                <Link href={from ? `/clubs/${from.id}` : "#"} className="flex items-center gap-3">
                  <ClubLogo club={from} size={56} />
                  <div>
                    <div className="text-xs text-[var(--text-dim)]">From</div>
                    <div className="font-semibold">{from?.name ?? "Free agent"}</div>
                  </div>
                </Link>
                <div className="text-center text-[var(--accent)]">→</div>
                <Link href={`/clubs/${to.id}`} className="flex items-center gap-3 text-right">
                  <div>
                    <div className="text-xs text-[var(--text-dim)]">To</div>
                    <div className="font-semibold">{to.name}</div>
                  </div>
                  <ClubLogo club={to} size={56} />
                </Link>
              </div>
            </div>

            <div className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Announced" value={formatDate(transfer.announcedAt, "long")} />
              <Stat label="Deal date" value={formatDate(transfer.date, "long")} />
              <Stat
                label="Contract"
                value={
                  transfer.contractLength
                    ? `${transfer.contractLength} years · until ${transfer.contractUntil ? formatDate(transfer.contractUntil) : "—"}`
                    : "—"
                }
              />
              <Stat label="vs market value" value={valueDiff.label} accent />
            </div>

            <div className="border-t border-[var(--border)] px-6 pb-6">
              <p className="text-[var(--text-muted)]">{transfer.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {transfer.why.sources.slice(0, 3).map((s) => (
                  <ReliabilityBadge key={s.name} level={s.reliability} />
                ))}
              </div>
            </div>
          </GlassCard>

          <WhySection why={transfer.why} playerName={player.name} />
        </div>

        <aside className="space-y-6">
          <GlassCard hover={false}>
            <h3 className="mb-4 font-[family-name:var(--font-display)] text-lg font-bold">
              Financial snapshot
            </h3>
            <div className="space-y-3 text-sm">
              <Row label="Transfer fee" value={formatFee(transfer.fee)} />
              <Row label="Market value then" value={formatFee(transfer.marketValueAtTransfer)} />
              <Row label="Current MV" value={formatFee(player.marketValue)} />
              <Row label="Difference" value={valueDiff.label} />
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <h3 className="mb-3 font-[family-name:var(--font-display)] text-lg font-bold">
              Player now
            </h3>
            <Link href={`/players/${player.slug}`} className="flex items-center gap-3">
              <PlayerPhoto player={player} size={56} />
              <div>
                <div className="font-semibold">{player.name}</div>
                <div className="text-xs text-[var(--text-muted)]">
                  {player.stats.goals} G · {player.stats.assists} A · rating {player.stats.rating}
                </div>
              </div>
            </Link>
          </GlassCard>

          {related.length > 0 && (
            <div>
              <SectionHeading title="Related arrivals" />
              <div className="space-y-4">
                {related.map((t) => (
                  <TransferCard key={t.id} transfer={t} variant="compact" showWhyTeaser={false} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-3">
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
      <div className={`mt-1 text-sm font-semibold ${accent ? "text-[var(--accent)]" : ""}`}>
        {value}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-2">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
