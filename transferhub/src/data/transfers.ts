import type { Transfer } from "@/lib/types";

export const transfers: Transfer[] = [
  {
    id: "t-mbappe-rma",
    playerId: "mbappe",
    fromClubId: "psg",
    toClubId: "real-madrid",
    fee: 0,
    feeCurrency: "EUR",
    marketValueAtTransfer: 180_000_000,
    type: "free",
    status: "confirmed",
    date: "2024-07-01",
    announcedAt: "2024-06-03",
    contractLength: 5,
    contractUntil: "2029-06-30",
    season: "2024/25",
    description:
      "Mbappé completes a free transfer to Real Madrid after his PSG contract expires — the most anticipated free signing of the decade.",
    why: {
      reasons: ["contract_expired", "dream_club", "higher_salary", "new_project"],
      summary:
        "Mbappé ran down his PSG deal despite multi-year renewal offers. Real Madrid had been his dream destination since childhood, and Florentino Pérez structured a landmark package — salary, image rights, and Champions League pedigree — that PSG could not match emotionally or structurally.",
      tacticalNote:
        "Ancelotti/Xabi Alonso systems needed a central reference who could stretch defences and finish at elite volume alongside Vinícius and Bellingham.",
      financialNote:
        "As a free agent, Madrid avoided a nine-figure fee while allocating budget into wages and squad depth — a classic FFP-aware structure for a superstar.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2024-06-03" },
        { name: "L'Équipe", reliability: "high", reportedAt: "2024-05-28" },
        { name: "Marca", reliability: "high", reportedAt: "2024-05-20" },
      ],
    },
    trendingScore: 100,
  },
  {
    id: "t-bellingham-rma",
    playerId: "bellingham",
    fromClubId: "dortmund",
    toClubId: "real-madrid",
    fee: 103_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 120_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2023-07-01",
    announcedAt: "2023-06-14",
    contractLength: 6,
    contractUntil: "2029-06-30",
    season: "2023/24",
    description:
      "Jude Bellingham joins Real Madrid from Borussia Dortmund in a club-record midfield deal.",
    why: {
      reasons: ["dream_club", "tactical_fit", "coach_request", "new_project"],
      summary:
        "Madrid identified Bellingham as the midfielder who could score box-to-box while controlling tempo. Dortmund accepted a structured fee with add-ons; Bellingham chose Madrid over Premier League interest because of the club's history and guaranteed pathway into the first XI.",
      tacticalNote:
        "Carlo Ancelotti wanted a dynamic No.8/10 hybrid who presses high and arrives in the box — Bellingham's Dortmund tape matched perfectly.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2023-06-07" },
        { name: "Sky Sports", reliability: "high", reportedAt: "2023-06-01" },
        { name: "AS", reliability: "high", reportedAt: "2023-05-28" },
      ],
    },
    trendingScore: 92,
  },
  {
    id: "t-haaland-mci",
    playerId: "haaland",
    fromClubId: "dortmund",
    toClubId: "man-city",
    fee: 60_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 150_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2022-07-01",
    announcedAt: "2022-05-10",
    contractLength: 5,
    contractUntil: "2027-06-30",
    season: "2022/23",
    description:
      "Erling Haaland triggers his Dortmund release clause to join Manchester City.",
    why: {
      reasons: ["sell_on_clause", "tactical_fit", "coach_request", "new_project"],
      summary:
        "A release clause made Haaland attainable below market value. Pep Guardiola personally endorsed the profile; City needed a focal No.9 after years of false-nine experiments. Haaland wanted Guardiola's coaching and Premier League titles.",
      tacticalNote:
        "City redesigned attacking patterns around Haaland's runs in behind — inverted full-backs and creative midfielders feeding a pure finisher.",
      financialNote:
        "The clause turned a €150M+ valuation into a €60M acquisition — historically one of the best bargains at the elite level.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2022-05-10" },
        { name: "The Athletic", reliability: "high", reportedAt: "2022-04-20" },
      ],
    },
    trendingScore: 95,
  },
  {
    id: "t-wirtz-liv",
    playerId: "wirtz",
    fromClubId: "dortmund",
    toClubId: "liverpool",
    fee: 116_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 130_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2025-07-01",
    announcedAt: "2025-06-20",
    contractLength: 5,
    contractUntil: "2030-06-30",
    season: "2025/26",
    description:
      "Florian Wirtz becomes Liverpool's record signing, arriving from Bayer Leverkusen/Dortmund pathway as Slot's creative centrepiece.",
    why: {
      reasons: ["tactical_fit", "coach_request", "playing_time", "new_project"],
      summary:
        "Arne Slot wanted a left-footed creator who could operate as a 10 or wide 8. Liverpool outbid Premier League rivals with a sporting project promise: immediate starring role, Champions League football, and a long-term rebuild around youth and intensity.",
      tacticalNote:
        "Wirtz's half-space inventiveness fits Slot's positional play — combining with full-backs and late midfield runners.",
      financialNote:
        "Fee structured with add-ons; Liverpool viewed the outlay as replacing multiple creative outputs in one profile.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2025-06-18" },
        { name: "The Athletic", reliability: "high", reportedAt: "2025-06-12" },
        { name: "Sky Germany", reliability: "high", reportedAt: "2025-06-10" },
      ],
    },
    trendingScore: 98,
  },
  {
    id: "t-isak-liv",
    playerId: "isak",
    fromClubId: "tottenham",
    toClubId: "liverpool",
    fee: 125_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 100_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2025-08-15",
    announcedAt: "2025-08-12",
    contractLength: 5,
    contractUntil: "2030-06-30",
    season: "2025/26",
    description:
      "Alexander Isak joins Liverpool in a British-record deal to lead the line under Arne Slot.",
    why: {
      reasons: ["tactical_fit", "coach_request", "injury_concern", "higher_salary"],
      summary:
        "Liverpool needed a proven Premier League No.9 after inconsistent striking returns. Slot specifically requested Isak's hold-up and finishing. The selling club held firm on valuation; Liverpool paid a premium for immediacy before the deadline.",
      tacticalNote:
        "Isak links midfield progressions and finishes crosses — unlocking wide creators like Wirtz and Salah-style patterns.",
      financialNote:
        "Fee above market value reflects scarcity of elite, available strikers mid-window and title-race urgency.",
      sources: [
        { name: "David Ornstein", reliability: "verified", reportedAt: "2025-08-10" },
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2025-08-11" },
      ],
    },
    trendingScore: 97,
  },
  {
    id: "t-palmer-che",
    playerId: "palmer",
    fromClubId: "man-city",
    toClubId: "chelsea",
    fee: 42_500_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 40_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2023-09-01",
    announcedAt: "2023-09-01",
    contractLength: 7,
    contractUntil: "2030-06-30",
    season: "2023/24",
    description:
      "Cole Palmer leaves Manchester City for Chelsea seeking first-team football — and becomes an instant star.",
    why: {
      reasons: ["playing_time", "tactical_fit", "squad_depth", "new_project"],
      summary:
        "Palmer was blocked by City's attacking depth. Chelsea offered a primary creative role and long contract. City accepted a fee that looked fair then — and like a steal once Palmer exploded in west London.",
      tacticalNote:
        "Chelsea needed a left-footed creator cutting inside from the right — Palmer's City academy profile translated immediately.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2023-09-01" },
        { name: "The Athletic", reliability: "high", reportedAt: "2023-08-28" },
      ],
    },
    trendingScore: 88,
  },
  {
    id: "t-nico-bar",
    playerId: "nico-williams",
    fromClubId: "atletico",
    toClubId: "barcelona",
    fee: 58_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 60_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2025-07-20",
    announcedAt: "2025-07-18",
    contractLength: 5,
    contractUntil: "2030-06-30",
    season: "2025/26",
    description:
      "Nico Williams joins Barcelona via release clause — reuniting with Spain teammates under Hansi Flick.",
    why: {
      reasons: ["dream_club", "tactical_fit", "ffp_reasons", "new_project"],
      summary:
        "Barcelona structured the clause payment carefully under La Liga salary limits. Williams wanted Camp Nou and a left-wing role beside Yamal. Athletic/previous club dynamics and international chemistry accelerated personal terms.",
      tacticalNote:
        "Flick's vertical wing play needs explosive 1v1 carriers — Williams mirrors Yamal on the opposite flank.",
      financialNote:
        "Barcelona used registrations, sales, and clause mechanics to fit the deal within FFP constraints.",
      sources: [
        { name: "Fabrizio Romano", reliability: "verified", reportedAt: "2025-07-17" },
        { name: "Mundo Deportivo", reliability: "high", reportedAt: "2025-07-15" },
      ],
    },
    trendingScore: 90,
  },
  {
    id: "t-rodri-mci",
    playerId: "rodri",
    fromClubId: "atletico",
    toClubId: "man-city",
    fee: 70_000_000,
    feeCurrency: "EUR",
    marketValueAtTransfer: 70_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2019-07-01",
    announcedAt: "2019-07-03",
    contractLength: 5,
    contractUntil: "2024-06-30",
    season: "2019/20",
    description:
      "Rodri joins Manchester City from Atlético Madrid to become Pep's midfield metronome.",
    why: {
      reasons: ["tactical_fit", "coach_request", "new_project"],
      summary:
        "Guardiola needed a progressive destroyer after Fernandinho's ageing cycle. Atlético accepted a fair fee; Rodri chose City's project over staying in Spain.",
      sources: [
        { name: "Guillem Balagué", reliability: "high", reportedAt: "2019-06-20" },
        { name: "Manchester Evening News", reliability: "medium", reportedAt: "2019-06-25" },
      ],
    },
    trendingScore: 70,
  },
  {
    id: "t-saka-extension",
    playerId: "saka",
    fromClubId: "arsenal",
    toClubId: "arsenal",
    fee: null,
    feeCurrency: "EUR",
    marketValueAtTransfer: 140_000_000,
    type: "permanent",
    status: "rumour",
    date: "2026-07-01",
    announcedAt: "2026-07-01",
    contractLength: 5,
    contractUntil: "2031-06-30",
    season: "2025/26",
    description:
      "Contract talks ongoing — listed here as retention drama rather than an outbound move.",
    why: {
      reasons: ["higher_salary", "dream_club", "new_project"],
      summary:
        "Saka's renewal is about wages matching Ballon d'Or-level importance while keeping Arsenal's wage structure coherent. No serious exit talks — but every delay fuels speculation.",
      sources: [
        { name: "David Ornstein", reliability: "high", reportedAt: "2026-07-10" },
      ],
    },
    trendingScore: 75,
  },
  {
    id: "t-vinicius-loan-demo",
    playerId: "saliba",
    fromClubId: "arsenal",
    toClubId: "arsenal",
    fee: 0,
    feeCurrency: "EUR",
    marketValueAtTransfer: 80_000_000,
    type: "permanent",
    status: "confirmed",
    date: "2022-07-01",
    announcedAt: "2022-07-01",
    contractLength: 5,
    contractUntil: "2027-06-30",
    season: "2022/23",
    description:
      "Saliba returns from loans to lock down Arsenal's back line — a 'transfer' of status more than clubs.",
    why: {
      reasons: ["tactical_fit", "coach_request", "playing_time"],
      summary:
        "After developmental loans, Arteta trusted Saliba as a starter. The club declined huge bids — retaining him became the transfer story.",
      sources: [
        { name: "The Athletic", reliability: "high", reportedAt: "2022-08-01" },
      ],
    },
    trendingScore: 60,
  },
];

export function getTransfer(id: string) {
  return transfers.find((t) => t.id === id);
}

export function getTransfersByPlayer(playerId: string) {
  return transfers
    .filter((t) => t.playerId === playerId && t.fromClubId !== t.toClubId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getTransfersByClub(clubId: string) {
  return transfers.filter(
    (t) =>
      (t.fromClubId === clubId || t.toClubId === clubId) &&
      t.fromClubId !== t.toClubId &&
      t.status === "confirmed"
  );
}

export function getConfirmedTransfers() {
  return transfers
    .filter((t) => t.status === "confirmed" && t.fromClubId !== t.toClubId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getTrendingTransfers(limit = 6) {
  return getConfirmedTransfers()
    .sort((a, b) => b.trendingScore - a.trendingScore)
    .slice(0, limit);
}

export function getBiggestTransfers(limit = 6) {
  return getConfirmedTransfers()
    .filter((t) => t.fee !== null && t.fee > 0)
    .sort((a, b) => (b.fee ?? 0) - (a.fee ?? 0))
    .slice(0, limit);
}
