/**
 * Football API adapter layer.
 * Swap mock implementations for API-Football, Sportmonks, etc.
 */

import { db } from "@/data";
import type { SearchFilters } from "@/lib/types";

export interface FootballApiProvider {
  name: string;
  getTransfers: (filters?: SearchFilters) => Promise<unknown>;
  getPlayer: (id: string) => Promise<unknown>;
  getClub: (id: string) => Promise<unknown>;
  getRumours: () => Promise<unknown>;
}

export const mockProvider: FootballApiProvider = {
  name: "TransferHub Mock",
  async getTransfers(filters) {
    return db.searchTransfers(filters ?? {});
  },
  async getPlayer(id) {
    return db.getPlayer(id) ?? null;
  },
  async getClub(id) {
    return db.clubs.find((c) => c.id === id) ?? null;
  },
  async getRumours() {
    return db.rumours;
  },
};

/**
 * Example wiring for API-Football (requires API_FOOTBALL_KEY).
 * Kept as a stub so production keys never ship in client code.
 */
export const apiFootballProvider: FootballApiProvider = {
  name: "API-Football",
  async getTransfers() {
    const key = process.env.API_FOOTBALL_KEY;
    if (!key) throw new Error("API_FOOTBALL_KEY missing");
    // Placeholder — map upstream payloads into TransferHub types before returning.
    const res = await fetch(`${process.env.API_FOOTBALL_BASE || "https://v3.football.api-sports.io"}/transfers`, {
      headers: { "x-apisports-key": key },
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(`API-Football error ${res.status}`);
    return res.json();
  },
  async getPlayer(id) {
    const key = process.env.API_FOOTBALL_KEY;
    if (!key) throw new Error("API_FOOTBALL_KEY missing");
    const res = await fetch(
      `${process.env.API_FOOTBALL_BASE || "https://v3.football.api-sports.io"}/players?id=${id}`,
      { headers: { "x-apisports-key": key }, next: { revalidate: 600 } }
    );
    if (!res.ok) throw new Error(`API-Football error ${res.status}`);
    return res.json();
  },
  async getClub(id) {
    const key = process.env.API_FOOTBALL_KEY;
    if (!key) throw new Error("API_FOOTBALL_KEY missing");
    const res = await fetch(
      `${process.env.API_FOOTBALL_BASE || "https://v3.football.api-sports.io"}/teams?id=${id}`,
      { headers: { "x-apisports-key": key }, next: { revalidate: 600 } }
    );
    if (!res.ok) throw new Error(`API-Football error ${res.status}`);
    return res.json();
  },
  async getRumours() {
    return [];
  },
};

export function getProvider(): FootballApiProvider {
  const mode = process.env.FOOTBALL_API_PROVIDER || "mock";
  if (mode === "api-football") return apiFootballProvider;
  return mockProvider;
}
