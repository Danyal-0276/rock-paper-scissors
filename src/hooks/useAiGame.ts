"use client";

import { useCallback, useState } from "react";
import { pickAiChoice } from "@/lib/game/ai";
import { applyScore, emptyScore, resolveRound } from "@/lib/game/engine";
import type {
  Choice,
  Difficulty,
  RoundResult,
  Score,
} from "@/lib/game/types";

export function useAiGame(difficulty: Difficulty) {
  const [score, setScore] = useState<Score>(() => emptyScore());
  const [history, setHistory] = useState<Choice[]>([]);
  const [lastRound, setLastRound] = useState<RoundResult | null>(null);

  const play = useCallback(
    (userChoice: Choice) => {
      const aiChoice = pickAiChoice(difficulty, history);
      const result = resolveRound(userChoice, aiChoice);
      setLastRound(result);
      setScore((prev) => applyScore(prev, result));
      setHistory((prev) => [...prev, userChoice]);
    },
    [difficulty, history]
  );

  const reset = useCallback(() => {
    setScore(emptyScore());
    setHistory([]);
    setLastRound(null);
  }, []);

  return { score, lastRound, play, reset, history };
}
