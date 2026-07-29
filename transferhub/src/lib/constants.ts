import type { ReliabilityLevel, WhyReason } from "./types";

export const APP_NAME = "TransferHub";
export const APP_TAGLINE = "The transfer story behind every move";

export const CURRENT_SEASON = "2025/26";

export const WHY_LABELS: Record<WhyReason, { label: string; description: string }> = {
  contract_expired: {
    label: "Contract expired",
    description: "Player was free to negotiate after contract end",
  },
  dream_club: {
    label: "Dream club",
    description: "Long-standing personal ambition to join this club",
  },
  higher_salary: {
    label: "Higher salary",
    description: "Significant wage increase sealed the deal",
  },
  tactical_fit: {
    label: "Tactical fit",
    description: "Profile matches the coach's system and style",
  },
  coach_request: {
    label: "Coach requested",
    description: "Manager personally pushed for the signing",
  },
  ffp_reasons: {
    label: "FFP / finances",
    description: "Financial Fair Play or balance-sheet pressure",
  },
  playing_time: {
    label: "Playing time",
    description: "Seeking more minutes / guaranteed role",
  },
  family_reasons: {
    label: "Family / lifestyle",
    description: "Personal or family factors influenced the move",
  },
  new_project: {
    label: "New project",
    description: "Attracted by a club rebuild or sporting project",
  },
  sell_on_clause: {
    label: "Sell-on / clauses",
    description: "Contract clauses or sell-on dynamics accelerated talks",
  },
  injury_concern: {
    label: "Injury / squad need",
    description: "Injuries or squad gaps created urgency",
  },
  squad_depth: {
    label: "Squad depth",
    description: "Depth chart and competition for places drove the exit",
  },
};

export const RELIABILITY_META: Record<
  ReliabilityLevel,
  { label: string; color: string; score: number }
> = {
  verified: { label: "Verified", color: "#22c55e", score: 100 },
  high: { label: "High confidence", color: "#4ade80", score: 85 },
  medium: { label: "Medium", color: "#eab308", score: 60 },
  low: { label: "Low", color: "#f97316", score: 35 },
  speculation: { label: "Speculation", color: "#ef4444", score: 15 },
};

export const POSITION_LABELS: Record<string, string> = {
  GK: "Goalkeeper",
  CB: "Centre-Back",
  LB: "Left-Back",
  RB: "Right-Back",
  LWB: "Left Wing-Back",
  RWB: "Right Wing-Back",
  CDM: "Defensive Midfielder",
  CM: "Central Midfielder",
  CAM: "Attacking Midfielder",
  LM: "Left Midfielder",
  RM: "Right Midfielder",
  LW: "Left Winger",
  RW: "Right Winger",
  CF: "Centre-Forward",
  ST: "Striker",
};

/** Summer window close — demo deadline */
export const TRANSFER_DEADLINE = new Date("2026-09-01T23:00:00Z");

export const API_PROVIDERS = {
  apiFootball: "https://v3.football.api-sports.io",
  sportmonks: "https://api.sportmonks.com/v3/football",
} as const;
