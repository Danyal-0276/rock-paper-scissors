"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChoicePicker } from "@/components/ChoicePicker";
import { PlayerNameFields } from "@/components/PlayerNameFields";
import { RoundResultBanner } from "@/components/RoundResultBanner";
import { ScoreBoard } from "@/components/ScoreBoard";
import { useLocalGame } from "@/hooks/useLocalGame";
import { useRecordRound } from "@/hooks/useRecordRound";
import { labelChoice } from "@/lib/game/types";
import { loadLocalNames, saveLocalNames } from "@/lib/stats/leaderboard";

export default function LocalPage() {
  const { phase, score, lastRound, pick, nextRound, reset } = useLocalGame();
  const [aName, setAName] = useState("Player 1");
  const [bName, setBName] = useState("Player 2");

  useEffect(() => {
    const names = loadLocalNames();
    setAName(names.a);
    setBName(names.b);
  }, []);

  const roundId = useMemo(() => {
    if (!lastRound) return null;
    return `${lastRound.aChoice}-${lastRound.bChoice}-${score.a}-${score.b}`;
  }, [lastRound, score.a, score.b]);

  useRecordRound({
    mode: "local",
    roundId,
    outcome: lastRound?.outcome ?? null,
    aName,
    bName,
  });

  const phaseHint =
    phase === "pickA"
      ? `${aName.trim() || "Player 1"} — lock your choice (hidden from Player 2)`
      : phase === "pickB"
        ? `${bName.trim() || "Player 2"} — lock your choice`
        : "Round complete";

  let message = "";
  if (lastRound) {
    if (lastRound.outcome === "draw") message = "Draw! Same choice.";
    else if (lastRound.outcome === "win") {
      message = `${aName.trim() || "Player 1"} wins! ${labelChoice(lastRound.aChoice)} beats ${labelChoice(lastRound.bChoice)}`;
    } else {
      message = `${bName.trim() || "Player 2"} wins! ${labelChoice(lastRound.bChoice)} beats ${labelChoice(lastRound.aChoice)}`;
    }
  }

  return (
    <main className="app-shell">
      <div className="page-header">
        <h1>Local multiplayer</h1>
        <Link href="/" className="back-link">
          ← Modes
        </Link>
      </div>

      <PlayerNameFields
        aName={aName}
        bName={bName}
        onChangeA={(v) => {
          setAName(v);
          saveLocalNames(v, bName);
        }}
        onChangeB={(v) => {
          setBName(v);
          saveLocalNames(aName, v);
        }}
      />

      <ScoreBoard
        aLabel={aName.trim() || "Player 1"}
        bLabel={bName.trim() || "Player 2"}
        aScore={score.a}
        bScore={score.b}
      />

      <p className="phase-hint">{phaseHint}</p>

      {phase !== "revealed" && (
        <ChoicePicker disabled={false} onPick={pick} />
      )}

      {phase === "revealed" && lastRound && (
        <RoundResultBanner
          aLabel={aName.trim() || "Player 1"}
          bLabel={bName.trim() || "Player 2"}
          aChoice={lastRound.aChoice}
          bChoice={lastRound.bChoice}
          outcome={lastRound.outcome}
          message={message}
        />
      )}

      <div className="actions">
        {phase === "revealed" ? (
          <button type="button" className="btn" onClick={nextRound}>
            Next round
          </button>
        ) : null}
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset scores
        </button>
      </div>
    </main>
  );
}
