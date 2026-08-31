"use client";

import { motion } from "framer-motion";

interface MilestoneBadgeProps {
  name: string;
  icon: string;
  earned: boolean;
}

export function MilestoneBadge({ name, icon, earned }: MilestoneBadgeProps) {
  return (
    <motion.div
      initial={earned ? { scale: 0.8, opacity: 0 } : false}
      animate={earned ? { scale: 1, opacity: 1 } : { opacity: 0.4 }}
      className={`p-3 rounded-xl border text-center ${
        earned
          ? "bg-slate-800/50 border-slate-700"
          : "bg-slate-900/30 border-slate-800 grayscale"
      }`}
    >
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-xs font-medium text-slate-300">{name}</div>
    </motion.div>
  );
}
