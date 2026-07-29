import type { League } from "@/lib/types";

export const leagues: League[] = [
  {
    id: "pl",
    name: "Premier League",
    shortName: "EPL",
    country: "England",
    countryCode: "GB",
    logo: "/leagues/pl.svg",
    tier: 1,
    season: "2025/26",
  },
  {
    id: "laliga",
    name: "La Liga",
    shortName: "LaLiga",
    country: "Spain",
    countryCode: "ES",
    logo: "/leagues/laliga.svg",
    tier: 1,
    season: "2025/26",
  },
  {
    id: "seriea",
    name: "Serie A",
    shortName: "Serie A",
    country: "Italy",
    countryCode: "IT",
    logo: "/leagues/seriea.svg",
    tier: 1,
    season: "2025/26",
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    shortName: "Bundesliga",
    country: "Germany",
    countryCode: "DE",
    logo: "/leagues/bundesliga.svg",
    tier: 1,
    season: "2025/26",
  },
  {
    id: "ligue1",
    name: "Ligue 1",
    shortName: "Ligue 1",
    country: "France",
    countryCode: "FR",
    logo: "/leagues/ligue1.svg",
    tier: 1,
    season: "2025/26",
  },
  {
    id: "ucl",
    name: "UEFA Champions League",
    shortName: "UCL",
    country: "Europe",
    countryCode: "EU",
    logo: "/leagues/ucl.svg",
    tier: 0,
    season: "2025/26",
  },
];

export function getLeague(id: string) {
  return leagues.find((l) => l.id === id);
}
