"use client";

import { useEffect, useRef } from "react";
import type { RoundOutcome } from "@/lib/game/types";
import {
  recordResult,
  type StatsMode,
} from "@/lib/stats/leaderboard";

const recorded = new Set<string>();

/** Record one finished round onto the local leaderboard. */
export function useRecordRound(opts: {
  mode: StatsMode;
  roundId: string | null;
  outcome: RoundOutcome | null;
  aName: string;
  bName: string;
  enabled?: boolean;
}) {
  const { mode, roundId, outcome, aName, bName, enabled = true } = opts;
  const last = useRef<string | null>(null);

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
