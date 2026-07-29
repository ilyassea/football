"use client";

import { motion } from "framer-motion";
import { HelpCircle, Newspaper, Target, Wallet } from "lucide-react";
import { WHY_LABELS } from "@/lib/constants";
import type { TransferWhy } from "@/lib/types";
import { ReliabilityBadge } from "@/components/ui/ReliabilityBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatDate } from "@/lib/format";

export function WhySection({ why, playerName }: { why: TransferWhy; playerName: string }) {
  return (
    <GlassCard className="overflow-hidden p-0" hover={false}>
      <div className="border-b border-[var(--border)] bg-[linear-gradient(120deg,rgba(74,222,128,0.16),rgba(74,222,128,0.02))] px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500/15 text-[var(--accent)]">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
              Why?
            </p>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold md:text-2xl">
              Why did {playerName} make this move?
            </h3>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        <p className="text-base leading-relaxed text-[var(--text-muted)]">{why.summary}</p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {why.reasons.map((reason, i) => {
            const meta = WHY_LABELS[reason];
            return (
              <motion.div
                key={reason}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-4"
              >
                <div className="mb-2 text-sm font-bold text-[var(--accent)]">{meta.label}</div>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {meta.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {(why.tacticalNote || why.financialNote) && (
          <div className="grid gap-4 md:grid-cols-2">
            {why.tacticalNote && (
              <div className="rounded-2xl border border-sky-400/20 bg-sky-500/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-sky-300">
                  <Target className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Tactical fit</span>
                </div>
                <p className="text-sm text-[var(--text-muted)]">{why.tacticalNote}</p>
              </div>
            )}
            {why.financialNote && (
              <div className="rounded-2xl border border-amber-400/20 bg-amber-500/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-amber-300">
                  <Wallet className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Financial angle</span>
                </div>
                <p className="text-sm text-[var(--text-muted)]">{why.financialNote}</p>
              </div>
            )}
          </div>
        )}

        <div>
          <div className="mb-3 flex items-center gap-2 text-[var(--text-muted)]">
            <Newspaper className="h-4 w-4" />
            <h4 className="text-sm font-semibold">Sources that reported the move</h4>
          </div>
          <div className="space-y-2">
            {why.sources.map((source) => (
              <div
                key={`${source.name}-${source.reportedAt}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] px-3 py-2.5"
              >
                <div>
                  <div className="font-semibold">{source.name}</div>
                  <div className="text-xs text-[var(--text-dim)]">
                    Reported {formatDate(source.reportedAt, "long")}
                  </div>
                </div>
                <ReliabilityBadge level={source.reliability} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
