"use client";

import { useCallback, useState } from "react";
import { applyScore, emptyScore, resolveRound } from "@/lib/game/engine";
import type { Choice, RoundResult, Score } from "@/lib/game/types";

type Phase = "pickA" | "pickB" | "revealed";

export function useLocalGame() {
  const [phase, setPhase] = useState<Phase>("pickA");
  const [pendingA, setPendingA] = useState<Choice | null>(null);
  const [score, setScore] = useState<Score>(() => emptyScore());
  const [lastRound, setLastRound] = useState<RoundResult | null>(null);

  const pick = useCallback(
    (choice: Choice) => {
      if (phase === "pickA") {
        setPendingA(choice);
        setPhase("pickB");
        return;
      }
      if (phase === "pickB" && pendingA) {
        const result = resolveRound(pendingA, choice);
        setLastRound(result);
        setScore((prev) => applyScore(prev, result));
        setPendingA(null);
        setPhase("revealed");
      }
    },
    [phase, pendingA]
  );

  const nextRound = useCallback(() => {
    setPendingA(null);
    setLastRound(null);
    setPhase("pickA");
  }, []);

  const reset = useCallback(() => {
    setPendingA(null);
    setLastRound(null);
    setScore(emptyScore());
    setPhase("pickA");
  }, []);

  return { phase, score, lastRound, pick, nextRound, reset };
}
