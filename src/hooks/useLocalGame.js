"use client";

import { useCallback, useState } from "react";
import { applyScore, emptyScore, resolveRound } from "@/lib/game/engine";

export function useLocalGame() {
  const [phase, setPhase] = useState("pickA");
  const [pendingA, setPendingA] = useState(null);
  const [score, setScore] = useState(() => emptyScore());
  const [lastRound, setLastRound] = useState(null);

  const pick = useCallback(
    (choice) => {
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
