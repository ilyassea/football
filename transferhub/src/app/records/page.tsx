import { TransferCard } from "@/components/transfers/TransferCard";
import { TransferFeeChart } from "@/components/charts/Charts";
import { GlassCard, SectionHeading } from "@/components/ui/GlassCard";
import { getBiggestTransfers, getConfirmedTransfers } from "@/data/transfers";
import { getPlayer } from "@/data/players";
import { formatFee } from "@/lib/format";

export const metadata = { title: "Records" };

export default function RecordsPage() {
  const biggest = getBiggestTransfers(10);
  const free = getConfirmedTransfers().filter((t) => t.type === "free");
  const bargains = getConfirmedTransfers()
    .filter((t) => t.fee !== null && t.fee > 0)
    .map((t) => ({
      t,
      ratio: (t.fee ?? 0) / t.marketValueAtTransfer,
    }))
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 5);

  const chart = biggest.map((t) => ({
    name: getPlayer(t.playerId)?.name.split(" ").slice(-1)[0] ?? "?",
    fee: t.fee ?? 0,
  }));

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="All-time board"
        title="Most expensive transfers"
        subtitle="Record fees, free-agent masterclasses, and bargains relative to market value."
      />

      <GlassCard hover={false}>
        <TransferFeeChart data={chart} />
      </GlassCard>

      <section>
        <SectionHeading title="Highest fees" />
        <div className="grid gap-4 md:grid-cols-2">
          {biggest.map((t, i) => (
            <div key={t.id} className="relative">
              <span className="absolute left-3 top-3 z-10 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-black">
                #{i + 1}
              </span>
              <TransferCard transfer={t} showWhyTeaser={false} />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading title="Best bargains vs MV" />
          <div className="space-y-3">
            {bargains.map(({ t, ratio }) => {
              const player = getPlayer(t.playerId);
              return (
                <GlassCard key={t.id} className="flex items-center justify-between p-4">
                  <div>
                    <div className="font-semibold">{player?.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Paid {formatFee(t.fee)} · MV {formatFee(t.marketValueAtTransfer)}
                    </div>
                  </div>
                  <div className="text-right text-[var(--accent)]">
                    {(ratio * 100).toFixed(0)}% of MV
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
        <div>
          <SectionHeading title="Landmark free transfers" />
          <div className="grid gap-4">
            {free.map((t) => (
              <TransferCard key={t.id} transfer={t} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
