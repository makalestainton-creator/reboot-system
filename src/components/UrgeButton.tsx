"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UrgeMitigationEngine, GroundingExercise } from "@/lib/urge-tools";
import { BreathingGuide } from "./BreathingGuide";
import { DistractionChallenge } from "./DistractionChallenge";

type Mode =
  | "idle"
  | "selecting"
  | "exercise"
  | "panic"
  | "distraction"
  | "complete";

export function UrgeButton() {
  const [mode, setMode] = useState<Mode>("idle");
  const [exercise, setExercise] = useState<GroundingExercise | null>(null);
  const [exercises, setExercises] = useState<GroundingExercise[]>([]);
  const [currentPanicIndex, setCurrentPanicIndex] = useState(0);

  const handleUrge = () => setMode("selecting");

  const startExercise = (intensity?: "low" | "medium" | "high") => {
    const ex = UrgeMitigationEngine.getRandomExercise(intensity);
    setExercise(ex);
    setMode("exercise");
  };

  const startPanicMode = () => {
    const sequence = UrgeMitigationEngine.getPanicSequence();
    setExercises(sequence);
    setCurrentPanicIndex(0);
    setMode("panic");
  };

  const startDistraction = () => setMode("distraction");

  const complete = () => setMode("idle");

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleUrge}
        className="relative overflow-hidden bg-gradient-to-br from-rose-600 to-orange-600 rounded-2xl p-6 text-left w-full group"
      >
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative">
          <div className="text-3xl mb-2">🆘</div>
          <div className="text-xl font-bold text-white">I Have an Urge</div>
          <div className="text-rose-100 text-sm mt-1">
            Tap for immediate grounding tools
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className="inline-flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-100" />
          </span>
        </div>
      </motion.button>

      <AnimatePresence>
        {mode !== "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => mode === "selecting" && setMode("idle")}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto"
            >
              {mode === "selecting" && (
                <UrgeSelector
                  onExercise={startExercise}
                  onPanic={startPanicMode}
                  onDistraction={startDistraction}
                  onClose={() => setMode("idle")}
                />
              )}

              {mode === "exercise" && exercise && (
                <ExercisePlayer
                  exercise={exercise}
                  onComplete={() => setMode("complete")}
                  onCancel={() => setMode("selecting")}
                />
              )}

              {mode === "panic" && (
                <PanicMode
                  exercises={exercises}
                  currentIndex={currentPanicIndex}
                  onNext={() => {
                    if (currentPanicIndex >= exercises.length - 1) {
                      setMode("complete");
                    } else {
                      setCurrentPanicIndex((i) => i + 1);
                    }
                  }}
                />
              )}

              {mode === "distraction" && (
                <DistractionChallenge onComplete={() => setMode("complete")} />
              )}

              {mode === "complete" && (
                <div className="text-center">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold mb-2">You did it.</h3>
                  <p className="text-slate-400 mb-6">
                    The urge has passed. You are in control.
                  </p>
                  <button
                    onClick={complete}
                    className="w-full py-3 bg-emerald-600 rounded-xl font-semibold hover:bg-emerald-500"
                  >
                    Continue
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function UrgeSelector({
  onExercise,
  onPanic,
  onDistraction,
  onClose,
}: {
  onExercise: (i?: "low" | "medium" | "high") => void;
  onPanic: () => void;
  onDistraction: () => void;
  onClose: () => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">
        You are stronger than this urge.
      </h2>
      <p className="text-slate-400 mb-6">Choose a tool to ground yourself:</p>

      <div className="space-y-3">
        <button
          onClick={() => onExercise("low")}
          className="w-full p-4 bg-slate-800 rounded-xl text-left hover:bg-slate-700 transition-colors"
        >
          <div className="font-semibold">🧘 Gentle Grounding</div>
          <div className="text-sm text-slate-400">
            Breathing & sensory exercises
          </div>
        </button>

        <button
          onClick={() => onExercise("high")}
          className="w-full p-4 bg-slate-800 rounded-xl text-left hover:bg-slate-700 transition-colors"
        >
          <div className="font-semibold">💪 Physical Reset</div>
          <div className="text-sm text-slate-400">
            High-intensity interruption
          </div>
        </button>

        <button
          onClick={onDistraction}
          className="w-full p-4 bg-slate-800 rounded-xl text-left hover:bg-slate-700 transition-colors"
        >
          <div className="font-semibold">🧩 Mental Challenge</div>
          <div className="text-sm text-slate-400">
            Engage your prefrontal cortex
          </div>
        </button>

        <button
          onClick={onPanic}
          className="w-full p-4 bg-rose-900/30 border border-rose-800 rounded-xl text-left hover:bg-rose-900/50 transition-colors"
        >
          <div className="font-semibold text-rose-400">🔥 PANIC MODE</div>
          <div className="text-sm text-rose-300">
            Escalating intensity sequence
          </div>
        </button>
      </div>

      <button
        onClick={onClose}
        className="mt-4 w-full py-3 text-slate-500 hover:text-slate-300 transition-colors"
      >
        I'm okay now — close
      </button>
    </div>
  );
}

function ExercisePlayer({
  exercise,
  onComplete,
  onCancel,
}: {
  exercise: GroundingExercise;
  onComplete: () => void;
  onCancel: () => void;
}) {
  const [step, setStep] = useState(0);

  if (exercise.type === "breathing") {
    return (
      <div>
        <h3 className="text-xl font-bold mb-4">{exercise.title}</h3>
        <BreathingGuide onComplete={onComplete} />
        <button
          onClick={onCancel}
          className="mt-4 w-full py-2 text-slate-500 hover:text-slate-300 text-sm"
        >
          Choose different tool
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-mono text-slate-500">
          {step + 1} / {exercise.instructions.length}
        </span>
        <span className="text-xs px-2 py-1 bg-slate-800 rounded-full text-slate-400">
          {exercise.type}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-4">{exercise.title}</h3>

      <div className="space-y-4">
        {exercise.instructions.map((instruction, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: i <= step ? 1 : 0.3, x: 0 }}
            className={`p-4 rounded-xl cursor-pointer ${
              i === step
                ? "bg-slate-800 border border-slate-700"
                : "bg-transparent"
            }`}
            onClick={() =>
              i === step &&
              setStep((s) => Math.min(s + 1, exercise.instructions.length - 1))
            }
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  i < step
                    ? "bg-emerald-500 text-white"
                    : i === step
                      ? "bg-cyan-500 text-white"
                      : "bg-slate-700 text-slate-500"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <p className={i === step ? "text-white" : "text-slate-500"}>
                {instruction}
              </p>
            </div>
          </motion.div>
        ))}

        {step >= exercise.instructions.length - 1 && (
          <button
            onClick={onComplete}
            className="w-full py-3 bg-emerald-600 rounded-xl font-semibold hover:bg-emerald-500 mt-4"
          >
            Complete Exercise
          </button>
        )}
      </div>

      <button
        onClick={onCancel}
        className="mt-4 w-full py-2 text-slate-500 hover:text-slate-300 text-sm"
      >
        Choose different tool
      </button>
    </div>
  );
}

function PanicMode({
  exercises,
  currentIndex,
  onNext,
}: {
  exercises: GroundingExercise[];
  currentIndex: number;
  onNext: () => void;
}) {
  const ex = exercises[currentIndex];

  return (
    <div>
      <div className="mb-4">
        <div className="flex gap-1">
          {exercises.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${
                i < currentIndex
                  ? "bg-emerald-500"
                  : i === currentIndex
                    ? "bg-rose-500"
                    : "bg-slate-800"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="text-4xl mb-2">
          {ex.intensity === "low"
            ? "🟢"
            : ex.intensity === "medium"
              ? "🟡"
              : "🔴"}
        </div>
        <h3 className="text-lg font-bold">{ex.title}</h3>
        <p className="text-slate-400 text-sm">
          {ex.duration}s • {ex.intensity} intensity
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {ex.instructions.map((inst, i) => (
          <p key={i} className="text-sm text-slate-300">
            • {inst}
          </p>
        ))}
      </div>

      <button
        onClick={onNext}
        className="w-full py-3 bg-gradient-to-r from-rose-600 to-orange-600 rounded-xl font-bold"
      >
        {currentIndex < exercises.length - 1 ? "Next Exercise →" : "Finish"}
      </button>
    </div>
  );
}
