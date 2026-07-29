import { cn } from "@/lib/utils";
import type { Club } from "@/lib/types";

interface ClubLogoProps {
  club: Pick<Club, "name" | "shortName" | "colors"> | null | undefined;
  size?: number;
  className?: string;
}

export function ClubLogo({ club, size = 40, className }: ClubLogoProps) {
  if (!club) {
    return (
      <div
        className={cn(
          "grid place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-soft)] text-[10px] font-semibold text-[var(--text-dim)]",
          className
        )}
        style={{ width: size, height: size }}
        title="Free agent / Unknown"
      >
        FA
      </div>
    );
  }

  const [primary, secondary] = club.colors;

  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-full border border-white/10 shadow-lg",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${primary}, ${secondary})`,
      }}
      title={club.name}
    >
      <span
        className="font-bold tracking-tight text-white drop-shadow"
        style={{ fontSize: Math.max(10, size * 0.28) }}
      >
        {club.shortName.slice(0, 3)}
      </span>
      <span
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.55), transparent 45%)",
        }}
      />
    </div>
  );
}
