"use client";

import Link from "next/link";
import { ClubLogo } from "@/components/ui/ClubLogo";
import { PlayerPhoto } from "@/components/ui/PlayerPhoto";
import { GlassCard, SectionHeading } from "@/components/ui/GlassCard";
import { getClub } from "@/data/clubs";
import { getPlayer } from "@/data/players";
import { formatFee } from "@/lib/format";
import { useFavorites } from "@/stores/favorites";

export default function FavoritesPage() {
  const players = useFavorites((s) => s.players);
  const clubs = useFavorites((s) => s.clubs);
  const togglePlayer = useFavorites((s) => s.togglePlayer);
  const toggleClub = useFavorites((s) => s.toggleClub);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="Watchlist"
        title="Favorites & alerts"
        subtitle="Follow players and clubs. Notifications fire when your favorites are linked to deals or rumours."
      />

      <section>
        <SectionHeading title="Favorite players" />
        {players.length === 0 ? (
          <Empty href="/search" label="Browse transfers to favorite players" />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {players.map((id) => {
              const p = getPlayer(id);
              if (!p) return null;
              return (
                <GlassCard key={id} className="flex items-center justify-between p-4">
                  <Link href={`/players/${p.slug}`} className="flex items-center gap-3">
                    <PlayerPhoto player={p} size={48} className="rounded-xl" />
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-xs text-[var(--text-dim)]">{formatFee(p.marketValue)}</div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => togglePlayer(id)}
                    className="text-xs text-rose-300"
                  >
                    Remove
                  </button>
                </GlassCard>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <SectionHeading title="Favorite clubs" />
        {clubs.length === 0 ? (
          <Empty href="/search?league=pl" label="Follow clubs for deadline alerts" />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {clubs.map((id) => {
              const c = getClub(id);
              if (!c) return null;
              return (
                <GlassCard key={id} className="flex items-center justify-between p-4">
                  <Link href={`/clubs/${c.id}`} className="flex items-center gap-3">
                    <ClubLogo club={c} size={44} />
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-xs text-[var(--text-dim)]">
                        Alerts enabled · Net {formatFee(c.netSpendSeason)}
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleClub(id)}
                    className="text-xs text-rose-300"
                  >
                    Unfollow
                  </button>
                </GlassCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Empty({ href, label }: { href: string; label: string }) {
  return (
    <GlassCard className="p-8 text-center" hover={false}>
      <p className="text-[var(--text-muted)]">{label}</p>
      <Link href={href} className="mt-3 inline-block text-sm font-semibold text-[var(--accent)]">
        Explore →
      </Link>
    </GlassCard>
  );
}
