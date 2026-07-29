"use client";

import { useEffect, useState } from "react";
import { TRANSFER_DEADLINE } from "@/lib/constants";
import { formatCountdown } from "@/lib/format";
import { GlassCard } from "./GlassCard";

export function DeadlineCountdown() {
  const [now, setNow] = useState(() => formatCountdown(TRANSFER_DEADLINE));

  useEffect(() => {
    const id = setInterval(() => setNow(formatCountdown(TRANSFER_DEADLINE)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: now.days },
    { label: "Hours", value: now.hours },
    { label: "Mins", value: now.minutes },
    { label: "Secs", value: now.seconds },
  ];

  return (
    <GlassCard className="overflow-hidden p-0" hover={false}>
      <div className="border-b border-[var(--border)] bg-[linear-gradient(90deg,rgba(74,222,128,0.12),transparent)] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="live-dot" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Transfer deadline
          </p>
        </div>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {now.expired ? "Window closed" : "Summer window countdown"}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2 p-4">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] px-2 py-3 text-center"
          >
            <div className="font-[family-name:var(--font-display)] text-xl font-bold tabular-nums md:text-2xl">
              {String(u.value).padStart(2, "0")}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
