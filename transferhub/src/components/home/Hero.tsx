"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/search/SearchBar";
import { DeadlineCountdown } from "@/components/ui/DeadlineCountdown";
import { APP_NAME } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 md:px-6 md:pb-20 md:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)]"
          >
            Live transfer intelligence
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl"
          >
            <span className="text-gradient">{APP_NAME}</span>
            <span className="mt-3 block text-3xl text-[var(--text)] md:text-5xl">
              Fees are facts.
              <br />
              <span className="text-[var(--text-muted)]">Stories are everything.</span>
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg"
          >
            Track confirmed deals, rumours, market values, and the one thing almost nobody shows:
            <strong className="text-[var(--text)]"> why </strong>
            each transfer actually happened.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8"
          >
            <SearchBar />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28 }}
            className="mt-6 flex flex-wrap gap-3 text-sm"
          >
            <Link href="/transfers/t-mbappe-rma" className="rounded-full border border-[var(--border)] px-4 py-2 text-[var(--text-muted)] hover:border-[var(--border-strong)]">
              Why Mbappé → Madrid?
            </Link>
            <Link href="/search?type=free" className="rounded-full border border-[var(--border)] px-4 py-2 text-[var(--text-muted)] hover:border-[var(--border-strong)]">
              Free transfers
            </Link>
            <Link href="/records" className="rounded-full border border-[var(--border)] px-4 py-2 text-[var(--text-muted)] hover:border-[var(--border-strong)]">
              Biggest fees ever
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="animate-float"
        >
          <DeadlineCountdown />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Confirmed", value: "2.4k+" },
              { label: "Rumours", value: "860" },
              { label: "Clubs", value: "420" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)]/80 px-3 py-4 text-center backdrop-blur"
              >
                <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--accent)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-[var(--text-dim)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
