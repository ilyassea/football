import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  href?: string;
  createdAt: string;
  read: boolean;
  clubId?: string;
  playerId?: string;
}

interface NotificationState {
  items: AppNotification[];
  add: (n: Omit<AppNotification, "id" | "createdAt" | "read">) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  unreadCount: () => number;
}

export const useNotifications = create<NotificationState>()(
  persist(
    (set, get) => ({
      items: [
        {
          id: "welcome",
          title: "Deadline watch armed",
          body: "Favorite Arsenal and Liverpool to get transfer alerts during the window.",
          href: "/favorites",
          createdAt: new Date().toISOString(),
          read: false,
        },
        {
          id: "isak",
          title: "Isak → Liverpool confirmed",
          body: "Record deal done. Open the Why? breakdown.",
          href: "/transfers/t-isak-liv",
          createdAt: new Date(Date.now() - 86_400_000).toISOString(),
          read: false,
          clubId: "liverpool",
          playerId: "isak",
        },
      ],
      add: (n) =>
        set((s) => ({
          items: [
            {
              ...n,
              id: `n-${Date.now()}`,
              createdAt: new Date().toISOString(),
              read: false,
            },
            ...s.items,
          ],
        })),
      markRead: (id) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, read: true } : i)),
        })),
      markAllRead: () =>
        set((s) => ({ items: s.items.map((i) => ({ ...i, read: true })) })),
      unreadCount: () => get().items.filter((i) => !i.read).length,
    }),
    { name: "transferhub-notifications" }
  )
);
