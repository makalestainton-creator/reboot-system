"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface BreathingGuideProps {
  onComplete: () => void;
}

export function BreathingGuide({ onComplete }: BreathingGuideProps) {
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (cycles >= 5) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          setPhase((p) => {
            const next = (p + 1) % 4;
            if (next === 0) setCycles((cy) => cy + 1);
            return next;
          });
          return 4;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cycles, onComplete]);

  const phaseNames = ["Inhale", "Hold", "Exhale", "Hold"];
  const phaseColors = [
    "bg-emerald-500",
    "bg-amber-500",
    "bg-blue-500",
    "bg-slate-500",
  ];

  return (
    <div className="text-center py-8">
      <motion.div
        animate={{
          scale: phase === 0 ? 1.5 : phase === 2 ? 1 : 1.2,
          opacity: phase === 0 ? 1 : phase === 2 ? 0.6 : 0.8,
        }}
        transition={{ duration: 4, ease: "easeInOut" }}
        className={`w-32 h-32 mx-auto rounded-full ${phaseColors[phase]} mb-6 flex items-center justify-center`}
      >
        <span className="text-3xl font-bold text-white">{count}</span>
      </motion.div>

      <div className="text-2xl font-bold mb-2">{phaseNames[phase]}</div>
      <div className="text-slate-400 text-sm">Cycle {cycles + 1} of 5</div>
    </div>
  );
}
