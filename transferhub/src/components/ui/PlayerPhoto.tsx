import { cn } from "@/lib/utils";
import type { Player } from "@/lib/types";

const PALETTES = [
  ["#14532d", "#4ade80"],
  ["#1e3a5f", "#38bdf8"],
  ["#4c0519", "#fb7185"],
  ["#422006", "#fbbf24"],
  ["#2e1065", "#c4b5fd"],
  ["#083344", "#2dd4bf"],
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

interface PlayerPhotoProps {
  player: Pick<Player, "id" | "name" | "photo">;
  size?: number;
  className?: string;
  priority?: boolean;
}

export function PlayerPhoto({ player, size = 64, className }: PlayerPhotoProps) {
  const initials = player.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const [a, b] = PALETTES[hash(player.id) % PALETTES.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 shadow-xl",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(160deg, ${a}, ${b})`,
      }}
    >
      <div className="absolute inset-0 opacity-40 pitch-gradient" />
      <div className="relative z-10 flex h-full flex-col items-center justify-end pb-2">
        <div
          className="mb-auto mt-3 flex items-center justify-center rounded-full bg-black/20 font-bold text-white backdrop-blur-sm"
          style={{
            width: size * 0.55,
            height: size * 0.55,
            fontSize: size * 0.18,
          }}
        >
          {initials}
        </div>
        <div
          className="w-[70%] rounded-full bg-black/25 py-0.5 text-center font-medium tracking-wide text-white/90"
          style={{ fontSize: Math.max(8, size * 0.1) }}
        >
          {player.name.split(" ").slice(-1)[0]}
        </div>
      </div>
      <div
        className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-40"
        style={{ background: b }}
      />
    </div>
  );
}
