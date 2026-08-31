"use client";

import { useEffect, useState } from "react";
import { useStreakStore } from "@/stores/streakStore";
import { StreakEngine, StreakMetrics } from "@/lib/streak";
import { ProgressRing } from "./ProgressRing";
import { MilestoneBadge } from "./MilestoneBadge";
import { CheckInButton } from "./CheckInButton";
import { UrgeButton } from "./UrgeButton";
import { motion } from "framer-motion";

export function Dashboard() {
  const { streakStart, goalDays, nickname, lastCheckin } = useStreakStore();
  const [metrics, setMetrics] = useState<StreakMetrics | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (!streakStart) {
      setShowOnboarding(true);
      return;
    }

    const interval = setInterval(() => {
      const m = StreakEngine.calculateMetrics(new Date(streakStart), goalDays);
      setMetrics(m);
    }, 1000);

    return () => clearInterval(interval);
  }, [streakStart, goalDays]);

  if (showOnboarding || !streakStart) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />;
  }

  if (!metrics) return <DashboardSkeleton />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <header className="max-w-4xl mx-auto mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Reboot
          </h1>
          <p className="text-slate-400 text-sm">Welcome back, {nickname}</p>
        </div>
        <CheckInButton />
      </header>

      <section className="max-w-4xl mx-auto mb-10">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 text-center backdrop-blur-sm"
        >
          <div className="relative inline-block">
            <ProgressRing
              progress={metrics.progressPercent}
              size={240}
              strokeWidth={12}
            >
              <div className="text-center">
                <div className="text-6xl font-black tabular-nums tracking-tight">
                  {metrics.currentDays}
                </div>
                <div className="text-slate-400 text-sm uppercase tracking-widest mt-1">
                  Days
                </div>
                <div className="text-2xl font-mono text-slate-300 mt-2 tabular-nums">
                  {String(metrics.currentHours).padStart(2, "0")}:
                  {String(metrics.currentMinutes).padStart(2, "0")}:
                  {String(metrics.currentSeconds).padStart(2, "0")}
                </div>
              </div>
            </ProgressRing>
          </div>

          <div className="mt-6 flex justify-center gap-6 text-sm">
            <div className="text-center">
              <div className="text-slate-400">Goal</div>
              <div className="font-semibold text-emerald-400">
                {goalDays} days
              </div>
            </div>
            <div className="text-center">
              <div className="text-slate-400">Remaining</div>
              <div className="font-semibold text-cyan-400">
                {metrics.daysUntilGoal} days
              </div>
            </div>
          </div>

          {metrics.nextMilestone && (
            <div className="mt-6 max-w-md mx-auto">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Next: {metrics.nextMilestone.name}</span>
                <span>{Math.round(metrics.nextMilestone.progress)}%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${metrics.nextMilestone.progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          )}
        </motion.div>
      </section>

      <section className="max-w-4xl mx-auto mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <UrgeButton />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 text-left hover:border-slate-700 transition-colors"
        >
          <div className="text-2xl mb-2">📚</div>
          <div className="font-semibold">Educational Library</div>
          <div className="text-slate-400 text-sm mt-1">Coming soon</div>
        </motion.button>
      </section>

      <section className="max-w-4xl mx-auto">
        <h2 className="text-lg font-semibold mb-4">Milestones</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <MilestoneBadge name="First Step" icon="🌱" earned={true} />
          <MilestoneBadge
            name="One Week"
            icon="🛡️"
            earned={metrics.currentDays >= 7}
          />
          <MilestoneBadge
            name="Dopamine Reset"
            icon="🧠"
            earned={metrics.currentDays >= 14}
          />
          <MilestoneBadge
            name="21 Day Habit"
            icon="⚡"
            earned={metrics.currentDays >= 21}
          />
          <MilestoneBadge
            name="Month Free"
            icon="🏔️"
            earned={metrics.currentDays >= 30}
          />
          <MilestoneBadge
            name="Flatline"
            icon="🌊"
            earned={metrics.currentDays >= 45}
          />
          <MilestoneBadge
            name="Rewiring"
            icon="🔥"
            earned={metrics.currentDays >= 60}
          />
          <MilestoneBadge
            name="90 Days"
            icon="👑"
            earned={metrics.currentDays >= 90}
          />
        </div>
      </section>
    </div>
  );
}

function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(90);
  const { setNickname, initializeStreak } = useStreakStore();

  const start = () => {
    if (!name.trim()) return;
    setNickname(name);
    initializeStreak(new Date(), goal);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8"
      >
        <div className="text-4xl mb-4">🌱</div>
        <h1 className="text-2xl font-bold mb-2">Begin Your Reboot</h1>
        <p className="text-slate-400 mb-6">This is day one of your new life.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Your nickname (anonymous)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Warrior"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Goal duration
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[30, 90, 365].map((days) => (
                <button
                  key={days}
                  onClick={() => setGoal(days)}
                  className={`py-2 rounded-xl text-sm font-medium transition-colors ${
                    goal === days
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  {days} days
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={start}
            disabled={!name.trim()}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start My Journey
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="h-8 bg-slate-800 rounded w-32 mb-8" />
        <div className="h-64 bg-slate-800 rounded-3xl mb-8" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-32 bg-slate-800 rounded-2xl" />
          <div className="h-32 bg-slate-800 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
