"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface StreakState {
  streakStart: string | null;
  goalDays: number;
  lastCheckin: string | null;
  nickname: string;

  initializeStreak: (startDate: Date, goalDays: number) => void;
  logRelapse: () => void;
  checkIn: () => void;
  updateGoal: (days: number) => void;
  setNickname: (name: string) => void;
}

export const useStreakStore = create<StreakState>()(
  persist(
    (set) => ({
      streakStart: null,
      goalDays: 90,
      lastCheckin: null,
      nickname: "Warrior",

      initializeStreak: (startDate, goalDays) => {
        set({ streakStart: startDate.toISOString(), goalDays });
      },

      logRelapse: () => {
        set({ streakStart: new Date().toISOString(), lastCheckin: null });
      },

      checkIn: () => {
        set({ lastCheckin: new Date().toISOString() });
      },

      updateGoal: (days) => set({ goalDays: days }),
      setNickname: (name) => set({ nickname: name }),
    }),
    {
      name: "reboot-streak-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
