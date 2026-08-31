"use client";

import { useStreakStore } from "@/stores/streakStore";
import { StreakEngine } from "@/lib/streak";
import { motion } from "framer-motion";

export function CheckInButton() {
  const { lastCheckin, checkIn } = useStreakStore();
  const hasCheckedIn = StreakEngine.hasCheckedInToday(
    lastCheckin ? new Date(lastCheckin) : null,
  );

  if (hasCheckedIn) {
    return (
      <div className="px-4 py-2 bg-emerald-900/30 border border-emerald-800 rounded-full text-emerald-400 text-sm font-medium">
        ✓ Checked in today
      </div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={checkIn}
      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-full text-white text-sm font-medium transition-colors"
    >
      Daily Check-in
    </motion.button>
  );
}
