import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  players: string[];
  clubs: string[];
  togglePlayer: (id: string) => void;
  toggleClub: (id: string) => void;
  isFavoritePlayer: (id: string) => boolean;
  isFavoriteClub: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      players: [],
      clubs: [],
      togglePlayer: (id) =>
        set((s) => ({
          players: s.players.includes(id)
            ? s.players.filter((p) => p !== id)
            : [...s.players, id],
        })),
      toggleClub: (id) =>
        set((s) => ({
          clubs: s.clubs.includes(id)
            ? s.clubs.filter((c) => c !== id)
            : [...s.clubs, id],
        })),
      isFavoritePlayer: (id) => get().players.includes(id),
      isFavoriteClub: (id) => get().clubs.includes(id),
    }),
    { name: "transferhub-favorites" }
  )
);
