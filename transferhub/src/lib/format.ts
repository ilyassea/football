const CURRENCY_SYMBOLS: Record<string, string> = {
  EUR: "€",
  GBP: "£",
  USD: "$",
};

export function formatFee(
  amount: number | null | undefined,
  currency: "EUR" | "GBP" | "USD" = "EUR",
  options?: { freeLabel?: string }
): string {
  if (amount === null || amount === undefined) {
    return options?.freeLabel ?? "Undisclosed";
  }
  if (amount === 0) return "Free";

  const symbol = CURRENCY_SYMBOLS[currency] ?? "€";
  if (amount >= 1_000_000_000) {
    return `${symbol}${(amount / 1_000_000_000).toFixed(2)}B`;
  }
  if (amount >= 1_000_000) {
    const m = amount / 1_000_000;
    return `${symbol}${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  if (amount >= 1_000) {
    return `${symbol}${(amount / 1_000).toFixed(0)}K`;
  }
  return `${symbol}${amount}`;
}

export function formatValueDiff(fee: number | null, marketValue: number): {
  label: string;
  tone: "overpay" | "bargain" | "fair" | "neutral";
  percent: number | null;
} {
  if (fee === null) {
    return { label: "Undisclosed vs MV", tone: "neutral", percent: null };
  }
  if (fee === 0) {
    return { label: "Free signing", tone: "bargain", percent: -100 };
  }
  const diff = fee - marketValue;
  const percent = marketValue > 0 ? (diff / marketValue) * 100 : null;
  if (Math.abs(diff) < marketValue * 0.05) {
    return {
      label: "Fair value",
      tone: "fair",
      percent: percent === null ? null : Math.round(percent),
    };
  }
  if (diff > 0) {
    return {
      label: `+${formatFee(diff)} vs MV`,
      tone: "overpay",
      percent: percent === null ? null : Math.round(percent),
    };
  }
  return {
    label: `${formatFee(diff)} vs MV`,
    tone: "bargain",
    percent: percent === null ? null : Math.round(percent),
  };
}

export function formatDate(date: string, style: "short" | "long" | "relative" = "short"): string {
  const d = new Date(date);
  if (style === "long") {
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  if (style === "relative") {
    const diff = Date.now() - d.getTime();
    const hours = Math.floor(diff / 3_600_000);
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(date, "short");
  }
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age -= 1;
  return age;
}

export function formatHeight(cm: number): string {
  const feet = Math.floor(cm / 30.48);
  const inches = Math.round((cm / 2.54) % 12);
  return `${cm} cm (${feet}'${inches}")`;
}

export function formatCountdown(target: Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
} {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, expired: false };
}
