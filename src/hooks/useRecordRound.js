"use client";

import { useEffect, useRef } from "react";
import { recordResult } from "@/lib/stats/leaderboard";

const recorded = new Set();

export function useRecordRound({
  mode,
  roundId,
  outcome,
  aName,
  bName,
  enabled = true,
}) {
  const last = useRef(null);

  useEffect(() => {
    if (!enabled || !roundId || !outcome) return;
    const key = `${mode}:${roundId}:${outcome}`;
    if (last.current === key || recorded.has(key)) return;
    last.current = key;
    recorded.add(key);

    if (outcome === "draw") {
      recordResult({
        mode,
        drawNames: [aName.trim() || "Player 1", bName.trim() || "Player 2"],
      });
      return;
    }

    if (outcome === "win") {
      recordResult({
        mode,
        winnerName: aName.trim() || "Player 1",
        loserName: bName.trim() || "Player 2",
      });
    } else {
      recordResult({
        mode,
        winnerName: bName.trim() || "Player 2",
        loserName: aName.trim() || "Player 1",
      });
    }
  }, [enabled, mode, roundId, outcome, aName, bName]);
}
