import { clubs } from "./clubs";
import { leagues } from "./leagues";
import { players, getPlayer, getPlayersByClub, getSimilarPlayers } from "./players";
import {
  transfers,
  getTransfer,
  getTransfersByPlayer,
  getTransfersByClub,
  getConfirmedTransfers,
  getTrendingTransfers,
  getBiggestTransfers,
} from "./transfers";
import { rumours, news, transferWindows, getRumoursByPlayer } from "./rumours";
import type {
  Club,
  PaginatedResult,
  Player,
  SearchFilters,
  Transfer,
  TransferType,
} from "@/lib/types";

function matchesQuery(haystack: string, query?: string) {
  if (!query) return true;
  return haystack.toLowerCase().includes(query.toLowerCase());
}

export function searchTransfers(filters: SearchFilters = {}): PaginatedResult<Transfer> {
  const {
    query,
    club,
    league,
    country,
    position,
    season,
    type,
    minFee,
    maxFee,
    status,
    sortBy = "date",
    sortDir = "desc",
    page = 1,
    limit = 12,
  } = filters;

  let results = getConfirmedTransfers().filter((t) => {
    const player = getPlayer(t.playerId);
    const from = t.fromClubId ? clubs.find((c) => c.id === t.fromClubId) : null;
    const to = clubs.find((c) => c.id === t.toClubId);
    if (!player || !to) return false;

    if (query) {
      const blob = `${player.name} ${to.name} ${from?.name ?? ""} ${t.description}`;
      if (!matchesQuery(blob, query)) return false;
    }
    if (club && t.fromClubId !== club && t.toClubId !== club) return false;
    if (league && to.leagueId !== league && from?.leagueId !== league) return false;
    if (country && player.nationalityCode !== country && to.countryCode !== country) return false;
    if (position && player.position !== position) return false;
    if (season && t.season !== season) return false;
    if (type && type !== "all" && t.type !== type) return false;
    if (status && t.status !== status) return false;
    if (minFee !== undefined && (t.fee ?? 0) < minFee) return false;
    if (maxFee !== undefined && (t.fee ?? Infinity) > maxFee) return false;
    return true;
  });

  results = [...results].sort((a, b) => {
    let cmp = 0;
    if (sortBy === "fee") cmp = (a.fee ?? 0) - (b.fee ?? 0);
    else if (sortBy === "trending") cmp = a.trendingScore - b.trendingScore;
    else if (sortBy === "valueDiff") {
      const da = (a.fee ?? 0) - a.marketValueAtTransfer;
      const db = (b.fee ?? 0) - b.marketValueAtTransfer;
      cmp = da - db;
    } else cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
    return sortDir === "asc" ? cmp : -cmp;
  });

  const total = results.length;
  const start = (page - 1) * limit;
  const data = results.slice(start, start + limit);

  return { data, total, page, limit, hasMore: start + limit < total };
}

export function searchPlayers(query: string, limit = 8): Player[] {
  const q = query.toLowerCase();
  return players
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.nationality.toLowerCase().includes(q) ||
        p.position.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

export function searchClubs(query: string, limit = 8): Club[] {
  const q = query.toLowerCase();
  return clubs
    .filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

export function getClubArrivals(clubId: string) {
  return getTransfersByClub(clubId).filter((t) => t.toClubId === clubId);
}

export function getClubDepartures(clubId: string) {
  return getTransfersByClub(clubId).filter((t) => t.fromClubId === clubId);
}

export function getMostExpensiveSigning(clubId: string) {
  const arrivals = getClubArrivals(clubId).filter((t) => (t.fee ?? 0) > 0);
  return arrivals.sort((a, b) => (b.fee ?? 0) - (a.fee ?? 0))[0] ?? null;
}

export function getCareerSpend(playerId: string) {
  return getTransfersByPlayer(playerId).reduce((sum, t) => sum + (t.fee ?? 0), 0);
}

export function filterByType(type: TransferType) {
  return getConfirmedTransfers().filter((t) => t.type === type);
}

export {
  getPlayer,
  getPlayersByClub,
  getSimilarPlayers,
  getTransfer,
  getTransfersByPlayer,
  getTransfersByClub,
  getConfirmedTransfers,
  getTrendingTransfers,
  getBiggestTransfers,
  getRumoursByPlayer,
};

export const db = {
  leagues,
  clubs,
  players,
  transfers,
  rumours,
  news,
  transferWindows,
  getPlayer,
  getPlayersByClub,
  getSimilarPlayers,
  getTransfer,
  getTransfersByPlayer,
  getTransfersByClub,
  getConfirmedTransfers,
  getTrendingTransfers,
  getBiggestTransfers,
  getRumoursByPlayer,
  searchTransfers,
  searchPlayers,
  searchClubs,
  getClubArrivals,
  getClubDepartures,
  getMostExpensiveSigning,
  getCareerSpend,
  filterByType,
};
