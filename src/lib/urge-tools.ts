export interface GroundingExercise {
  id: string;
  type: "breathing" | "sensory" | "physical" | "cognitive";
  title: string;
  duration: number;
  instructions: string[];
  intensity: "low" | "medium" | "high";
}

export interface DistractionGame {
  id: string;
  name: string;
  type: "math" | "pattern";
  description: string;
  generator: () => { prompt: string; answer: string | number };
}

export const GROUNDING_EXERCISES: GroundingExercise[] = [
  {
    id: "box-breathing",
    type: "breathing",
    title: "Box Breathing",
    duration: 120,
    intensity: "low",
    instructions: [
      "Inhale deeply for 4 seconds...",
      "Hold your breath for 4 seconds...",
      "Exhale slowly for 4 seconds...",
      "Hold empty for 4 seconds...",
      "Repeat. Feel your heart rate slow.",
    ],
  },
  {
    id: "5-4-3-2-1",
    type: "sensory",
    title: "5-4-3-2-1 Grounding",
    duration: 90,
    intensity: "low",
    instructions: [
      "Name 5 things you can SEE right now",
      "Name 4 things you can TOUCH right now",
      "Name 3 things you can HEAR right now",
      "Name 2 things you can SMELL right now",
      "Name 1 thing you can TASTE right now",
    ],
  },
  {
    id: "cold-splash",
    type: "physical",
    title: "Cold Water Reset",
    duration: 60,
    intensity: "high",
    instructions: [
      "Go to the nearest sink",
      "Turn the water to cold",
      "Splash your face 10 times",
      "Hold your wrists under cold water for 30 seconds",
      "The shock resets your nervous system",
    ],
  },
  {
    id: "future-self",
    type: "cognitive",
    title: "Future Self Visualization",
    duration: 120,
    intensity: "medium",
    instructions: [
      "Close your eyes",
      "Imagine yourself 90 days from now",
      "You are confident, clear-minded, and in control",
      "Feel that future version thanking you for this moment of strength",
      "You are building that person right now",
    ],
  },
  {
    id: "burpee-blast",
    type: "physical",
    title: "Burpee Blast",
    duration: 90,
    intensity: "high",
    instructions: [
      "Stand up straight",
      "Do 10 burpees as fast as you can",
      "Rest 10 seconds",
      "Do 10 more",
      "Your body cannot sustain arousal under physical exhaustion",
    ],
  },
  {
    id: "math-challenge",
    type: "cognitive",
    title: "Mental Math Challenge",
    duration: 60,
    intensity: "medium",
    instructions: [
      "Multiply 17 × 23 in your head",
      "Now calculate 144 ÷ 12",
      "What is 8³?",
      "Your prefrontal cortex is now engaged — the urge pathway is interrupted",
    ],
  },
];

export const DISTRACTION_GAMES: DistractionGame[] = [
  {
    id: "prime-check",
    name: "Prime Hunter",
    type: "math",
    description: "Is this number prime?",
    generator: () => {
      const primes = [97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149];
      const nonPrimes = [95, 98, 100, 102, 104, 105, 106, 108, 110, 111, 112];
      const isPrime = Math.random() > 0.5;
      const num = isPrime
        ? primes[Math.floor(Math.random() * primes.length)]
        : nonPrimes[Math.floor(Math.random() * nonPrimes.length)];
      return {
        prompt: `Is ${num} a prime number?`,
        answer: isPrime ? "Yes" : "No",
      };
    },
  },
  {
    id: "pattern-continue",
    name: "Pattern Solver",
    type: "pattern",
    description: "Continue the number pattern",
    generator: () => {
      const start = Math.floor(Math.random() * 20) + 1;
      const step = Math.floor(Math.random() * 5) + 2;
      const seq = [start, start + step, start + step * 2, start + step * 3];
      return {
        prompt: `Continue: ${seq.join(", ")}, ?`,
        answer: start + step * 4,
      };
    },
  },
];

export class UrgeMitigationEngine {
  static getRandomExercise(
    preferredIntensity?: "low" | "medium" | "high",
  ): GroundingExercise {
    let pool = GROUNDING_EXERCISES;
    if (preferredIntensity) {
      pool = GROUNDING_EXERCISES.filter(
        (e) => e.intensity === preferredIntensity,
      );
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  static getPanicSequence(): GroundingExercise[] {
    const low = GROUNDING_EXERCISES.filter((e) => e.intensity === "low");
    const medium = GROUNDING_EXERCISES.filter((e) => e.intensity === "medium");
    const high = GROUNDING_EXERCISES.filter((e) => e.intensity === "high");

    return [
      low[Math.floor(Math.random() * low.length)],
      medium[Math.floor(Math.random() * medium.length)],
      high[Math.floor(Math.random() * high.length)],
    ];
  }

  static generateDistraction(): {
    game: DistractionGame;
    challenge: { prompt: string; answer: string | number };
  } {
    const game =
      DISTRACTION_GAMES[Math.floor(Math.random() * DISTRACTION_GAMES.length)];
    return { game, challenge: game.generator() };
  }
}
