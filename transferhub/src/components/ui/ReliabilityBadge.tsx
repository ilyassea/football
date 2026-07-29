import { RELIABILITY_META } from "@/lib/constants";
import type { ReliabilityLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ReliabilityBadge({
  level,
  compact = false,
}: {
  level: ReliabilityLevel;
  compact?: boolean;
}) {
  const meta = RELIABILITY_META[level];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-wider",
        compact && "px-1.5 py-0.5"
      )}
      style={{
        color: meta.color,
        borderColor: `${meta.color}55`,
        background: `${meta.color}18`,
      }}
      title={`Source reliability: ${meta.label}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: meta.color }}
      />
      {compact ? meta.score : meta.label}
    </span>
  );
}
