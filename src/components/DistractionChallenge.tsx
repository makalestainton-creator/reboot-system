"use client";

import { useState, useEffect } from "react";
import { UrgeMitigationEngine } from "@/lib/urge-tools";

interface DistractionChallengeProps {
  onComplete: () => void;
}

export function DistractionChallenge({
  onComplete,
}: DistractionChallengeProps) {
  const [challenge, setChallenge] = useState<{
    prompt: string;
    answer: string | number;
  } | null>(null);
  const [game, setGame] = useState<any>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [result, setResult] = useState<"idle" | "correct" | "wrong">("idle");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    generateNew();
  }, []);

  const generateNew = () => {
    const { game: g, challenge: c } =
      UrgeMitigationEngine.generateDistraction();
    setGame(g);
    setChallenge(c);
    setUserAnswer("");
    setResult("idle");
  };

  const checkAnswer = () => {
    const correct =
      userAnswer.trim().toLowerCase() ===
      String(challenge?.answer).toLowerCase();
    if (correct) {
      setResult("correct");
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak >= 3) {
        setTimeout(onComplete, 1500);
      } else {
        setTimeout(generateNew, 1000);
      }
    } else {
      setResult("wrong");
      setStreak(0);
    }
  };

  if (!challenge) return null;

  return (
    <div>
      <div className="text-center mb-6">
        <div className="text-3xl mb-2">🧩</div>
        <h3 className="text-lg font-bold">{game?.name}</h3>
        <p className="text-slate-400 text-sm">{game?.description}</p>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 mb-4 text-center">
        <p className="text-xl font-mono mb-4">{challenge.prompt}</p>

        <input
          type="text"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
          placeholder="Your answer..."
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-center text-lg focus:outline-none focus:border-cyan-500"
          autoFocus
        />

        {result === "correct" && (
          <p className="text-emerald-400 mt-2">
            ✓ Correct! {streak >= 3 ? "Challenge complete!" : "Next..."}
          </p>
        )}
        {result === "wrong" && (
          <p className="text-rose-400 mt-2">
            ✗ Try again. Answer: {challenge.answer}
          </p>
        )}
      </div>

      <div className="flex gap-3">
        <button
          onClick={checkAnswer}
          className="flex-1 py-3 bg-cyan-600 rounded-xl font-semibold hover:bg-cyan-500"
        >
          Submit
        </button>
        <button
          onClick={generateNew}
          className="px-4 py-3 bg-slate-800 rounded-xl hover:bg-slate-700"
        >
          Skip
        </button>
      </div>

      <div className="text-center mt-4 text-sm text-slate-500">
        Streak: {streak}/3
      </div>
    </div>
  );
}
