"use client";

import { useCallback, useState } from "react";
import { pickAiChoice } from "@/lib/game/ai";
import { applyScore, emptyScore, resolveRound } from "@/lib/game/engine";

export function useAiGame(difficulty) {
  const [score, setScore] = useState(() => emptyScore());
  const [history, setHistory] = useState([]);
  const [lastRound, setLastRound] = useState(null);

  const play = useCallback(
    (userChoice) => {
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
