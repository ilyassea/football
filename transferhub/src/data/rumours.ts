import type { Rumour, NewsItem, TransferWindow } from "@/lib/types";

export const rumours: Rumour[] = [
  {
    id: "r-saka-renewal",
    playerId: "saka",
    fromClubId: "arsenal",
    toClubId: "real-madrid",
    probability: 22,
    feeEstimate: 150_000_000,
    status: "cooling",
    updatedAt: "2026-07-20",
    summary:
      "Madrid admire Saka long-term, but Arsenal insist he is not for sale and renewal talks remain the priority.",
    sources: [
      { name: "Marca", reliability: "medium", reportedAt: "2026-07-18" },
      { name: "David Ornstein", reliability: "high", reportedAt: "2026-07-19" },
    ],
    why: {
      reasons: ["dream_club", "higher_salary"],
      summary: "Speculative link driven by contract timing and Madrid's wide-forward succession planning.",
    },
  },
  {
    id: "r-vinicius-saudi",
    playerId: "vinicius",
    fromClubId: "real-madrid",
    toClubId: "psg",
    probability: 12,
    feeEstimate: 250_000_000,
    status: "denied",
    updatedAt: "2026-07-15",
    summary:
      "PSG monitoring Vinícius contract situation; Real Madrid publicly shut down any summer exit.",
    sources: [
      { name: "RMC Sport", reliability: "low", reportedAt: "2026-07-12" },
      { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2026-07-14" },
    ],
  },
  {
    id: "r-saliba-bayern",
    playerId: "saliba",
    fromClubId: "arsenal",
    toClubId: "bayern",
    probability: 35,
    feeEstimate: 90_000_000,
    status: "hot",
    updatedAt: "2026-07-25",
    summary:
      "Bayern explore centre-back reinforcements; Saliba's contract window makes him a monitored target if Arsenal don't extend soon.",
    sources: [
      { name: "Sky Germany", reliability: "high", reportedAt: "2026-07-24" },
      { name: "The Athletic", reliability: "high", reportedAt: "2026-07-23" },
    ],
    why: {
      reasons: ["tactical_fit", "contract_expired", "coach_request"],
      summary:
        "Bayern want a ball-playing CB who can step into midfield. Saliba's timeline creates leverage — not an imminent deal.",
    },
  },
  {
    id: "r-palmer-city-return",
    playerId: "palmer",
    fromClubId: "chelsea",
    toClubId: "man-city",
    probability: 8,
    feeEstimate: 120_000_000,
    status: "denied",
    updatedAt: "2026-07-08",
    summary: "No substance to City buy-back chatter — Chelsea and Palmer aligned on long-term stay.",
    sources: [
      { name: "TalkSport", reliability: "speculation", reportedAt: "2026-07-07" },
    ],
  },
  {
    id: "r-yamal-interest",
    playerId: "yamal",
    fromClubId: "barcelona",
    toClubId: "man-city",
    probability: 5,
    feeEstimate: 300_000_000,
    status: "denied",
    updatedAt: "2026-07-05",
    summary: "City admire Yamal; Barcelona consider him unsellable. Pure speculative noise.",
    sources: [
      { name: "Daily Mail", reliability: "speculation", reportedAt: "2026-07-04" },
    ],
  },
  {
    id: "r-rodri-inter",
    playerId: "rodri",
    fromClubId: "man-city",
    toClubId: "inter",
    probability: 18,
    feeEstimate: 50_000_000,
    status: "cooling",
    updatedAt: "2026-07-22",
    summary:
      "Inter float late interest if City entertain midfield reshuffle — still considered unlikely.",
    sources: [
      { name: "Gazzetta dello Sport", reliability: "medium", reportedAt: "2026-07-21" },
    ],
  },
];

export const news: NewsItem[] = [
  {
    id: "n1",
    title: "Why Liverpool paid a premium for Isak",
    summary:
      "Inside Slot's striker brief, Newcastle's negotiation stance, and how the fee compares to market value.",
    source: "TransferHub Analysis",
    publishedAt: "2025-08-16",
    playerId: "isak",
    clubId: "liverpool",
    transferId: "t-isak-liv",
  },
  {
    id: "n2",
    title: "Mbappé's free transfer: the FFP blueprint",
    summary:
      "How Real Madrid structured wages and squad planning around football's biggest free agent.",
    source: "TransferHub Analysis",
    publishedAt: "2024-07-02",
    playerId: "mbappe",
    clubId: "real-madrid",
    transferId: "t-mbappe-rma",
  },
  {
    id: "n3",
    title: "Wirtz to Anfield — the creative rebuild",
    summary: "Arne Slot's first statement signing and what it means for Liverpool's midfield shape.",
    source: "TransferHub Analysis",
    publishedAt: "2025-06-21",
    playerId: "wirtz",
    clubId: "liverpool",
    transferId: "t-wirtz-liv",
  },
  {
    id: "n4",
    title: "Saliba watch: Bayern circling",
    summary: "Contract timelines, Arsenal's stance, and how serious the Bundesliga interest really is.",
    source: "TransferHub Rumours Desk",
    publishedAt: "2026-07-25",
    playerId: "saliba",
    clubId: "arsenal",
  },
];

export const transferWindows: TransferWindow[] = [
  {
    id: "pl-summer-26",
    name: "Premier League Summer Window",
    leagueId: "pl",
    opensAt: "2026-06-14T00:00:00Z",
    closesAt: "2026-09-01T23:00:00Z",
    season: "2025/26",
  },
  {
    id: "laliga-summer-26",
    name: "La Liga Summer Window",
    leagueId: "laliga",
    opensAt: "2026-07-01T00:00:00Z",
    closesAt: "2026-09-01T23:00:00Z",
    season: "2025/26",
  },
  {
    id: "seriea-summer-26",
    name: "Serie A Summer Window",
    leagueId: "seriea",
    opensAt: "2026-07-01T00:00:00Z",
    closesAt: "2026-09-01T22:00:00Z",
    season: "2025/26",
  },
  {
    id: "bundesliga-summer-26",
    name: "Bundesliga Summer Window",
    leagueId: "bundesliga",
    opensAt: "2026-07-01T00:00:00Z",
    closesAt: "2026-09-01T22:00:00Z",
    season: "2025/26",
  },
  {
    id: "ligue1-summer-26",
    name: "Ligue 1 Summer Window",
    leagueId: "ligue1",
    opensAt: "2026-06-10T00:00:00Z",
    closesAt: "2026-09-01T23:00:00Z",
    season: "2025/26",
  },
];

export function getRumour(id: string) {
  return rumours.find((r) => r.id === id);
}

export function getRumoursByPlayer(playerId: string) {
  return rumours.filter((r) => r.playerId === playerId);
}
