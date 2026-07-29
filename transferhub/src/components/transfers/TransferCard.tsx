"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Share2 } from "lucide-react";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { Badge } from "@/components/ui/GlassCard";
import { ReliabilityBadge } from "@/components/ui/ReliabilityBadge";
import { getClub } from "@/data/clubs";
import { getPlayer } from "@/data/players";
import { formatDate, formatFee, formatValueDiff } from "@/lib/format";
import { POSITION_LABELS } from "@/lib/constants";
import type { Transfer } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TransferCardProps {
  transfer: Transfer;
  variant?: "default" | "compact" | "featured";
  showWhyTeaser?: boolean;
}

export function TransferCard({
  transfer,
  variant = "default",
  showWhyTeaser = true,
}: TransferCardProps) {
  const player = getPlayer(transfer.playerId);
  const from = transfer.fromClubId ? getClub(transfer.fromClubId) : null;
  const to = getClub(transfer.toClubId);
  if (!player || !to) return null;

  const valueDiff = formatValueDiff(transfer.fee, transfer.marketValueAtTransfer);
  const topSource = transfer.why.sources.sort((a, b) => {
    const order = { verified: 5, high: 4, medium: 3, low: 2, speculation: 1 };
    return order[b.reliability] - order[a.reliability];
  })[0];

  async function share() {
    const url = `${window.location.origin}/transfers/${transfer.id}`;
    if (navigator.share) {
      await navigator.share({
        title: `${player!.name}: ${from?.shortName ?? "FA"} → ${to!.shortName}`,
        text: transfer.description,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
    }
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className={cn(
        "glass group relative overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]",
        variant === "featured" && "md:col-span-2",
        variant === "compact" && "rounded-2xl"
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
          style={{ background: `${to.colors[0]}33` }}
        />
      </div>

      <div className={cn("relative p-5", variant === "compact" && "p-4")}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <PlayerPhoto player={player} size={variant === "compact" ? 52 : 68} />
            <div>
              <Link
                href={`/players/${player.slug}`}
                className="font-[family-name:var(--font-display)] text-lg font-bold hover:text-[var(--accent)]"
              >
                {player.name}
              </Link>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span>{POSITION_LABELS[player.position]}</span>
                <span className="text-[var(--text-dim)]">·</span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-base leading-none">
                    {nationalityFlag(player.nationalityCode)}
                  </span>
                  {player.nationality}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge
              tone={
                transfer.type === "free"
                  ? "success"
                  : transfer.type === "loan" || transfer.type === "loan_with_option"
                    ? "info"
                    : "default"
              }
            >
              {transfer.type.replaceAll("_", " ")}
            </Badge>
            {topSource && <ReliabilityBadge level={topSource.reliability} compact />}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <ClubLogo club={from} size={36} />
            <span className="text-xs text-[var(--text-muted)]">{from?.shortName ?? "FA"}</span>
          </div>
          <div className="flex flex-col items-center">
            <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
            <span className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[var(--accent)]">
              {formatFee(transfer.fee, transfer.feeCurrency)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--text-muted)]">{to.shortName}</span>
            <ClubLogo club={to} size={36} />
          </div>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-2 text-xs md:grid-cols-4">
          <Meta label="Date" value={formatDate(transfer.date)} />
          <Meta
            label="Contract"
            value={transfer.contractLength ? `${transfer.contractLength} yrs` : "—"}
          />
          <Meta label="Market value" value={formatFee(transfer.marketValueAtTransfer)} />
          <Meta
            label="vs MV"
            value={valueDiff.label}
            tone={valueDiff.tone}
          />
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-muted)]">{transfer.description}</p>

        {showWhyTeaser && (
          <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Why did this happen?
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-[var(--text-muted)]">
              {transfer.why.summary}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {transfer.why.reasons.slice(0, 3).map((r) => (
                <span
                  key={r}
                  className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300"
                >
                  {r.replaceAll("_", " ")}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            href={`/transfers/${transfer.id}`}
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Full transfer story →
          </Link>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function Meta({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "overpay" | "bargain" | "fair" | "neutral";
}) {
  const color =
    tone === "overpay"
      ? "text-rose-300"
      : tone === "bargain"
        ? "text-emerald-300"
        : tone === "fair"
          ? "text-sky-300"
          : "text-[var(--text)]";
  return (
    <div className="rounded-xl border border-[var(--border)] bg-black/10 px-2.5 py-2">
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
      <div className={cn("mt-0.5 font-semibold", color)}>{value}</div>
    </div>
  );
}

function nationalityFlag(code: string) {
  if (code === "EU") return "🇪🇺";
  if (code.length !== 2) return "🏳️";
  const base = 0x1f1e6;
  const chars = code.toUpperCase().split("");
  return String.fromCodePoint(
    base + chars[0].charCodeAt(0) - 65,
    base + chars[1].charCodeAt(0) - 65
  );
}
