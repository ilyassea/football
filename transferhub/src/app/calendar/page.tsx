import { DeadlineCountdown } from "@/components/ui/DeadlineCountdown";
import { GlassCard, SectionHeading, Badge } from "@/components/ui/GlassCard";
import { transferWindows } from "@/data/rumours";
import { getLeague } from "@/data/leagues";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Transfer window calendar" };

export default function CalendarPage() {
  const now = Date.now();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <SectionHeading
            eyebrow="Calendar"
            title="Transfer window calendar"
            subtitle="Track when each major league opens and closes — and how long you have left."
          />
        </div>
        <DeadlineCountdown />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {transferWindows.map((w) => {
          const league = getLeague(w.leagueId);
          const opens = new Date(w.opensAt).getTime();
          const closes = new Date(w.closesAt).getTime();
          const status =
            now < opens ? "upcoming" : now > closes ? "closed" : "open";
          const progress = Math.min(
            100,
            Math.max(0, ((now - opens) / (closes - opens)) * 100)
          );

          return (
            <GlassCard key={w.id} className="p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                    {w.name}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {league?.country} · {w.season}
                  </p>
                </div>
                <Badge
                  tone={status === "open" ? "success" : status === "upcoming" ? "info" : "default"}
                >
                  {status}
                </Badge>
              </div>
              <div className="mb-3 h-2 overflow-hidden rounded-full bg-black/20">
                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{ width: `${status === "upcoming" ? 0 : progress}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    Opens
                  </div>
                  <div className="font-semibold">{formatDate(w.opensAt, "long")}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                    Closes
                  </div>
                  <div className="font-semibold">{formatDate(w.closesAt, "long")}</div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
