"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChoicePicker } from "@/components/ChoicePicker";
import { DifficultyPicker } from "@/components/DifficultyPicker";
import { RoundResultBanner } from "@/components/RoundResultBanner";
import { ScoreBoard } from "@/components/ScoreBoard";
import { useAiGame } from "@/hooks/useAiGame";
import { useRecordRound } from "@/hooks/useRecordRound";
import { labelChoice } from "@/lib/game/types";

export default function VsComputerPage() {
  const [difficulty, setDifficulty] = useState("normal");
  const { score, lastRound, play, reset } = useAiGame(difficulty);

  const roundId = useMemo(() => {
    if (!lastRound) return null;
    return `${lastRound.aChoice}-${lastRound.bChoice}-${score.a}-${score.b}-${difficulty}`;
  }, [lastRound, score.a, score.b, difficulty]);

  useRecordRound({
    mode: "ai",
    roundId,
    outcome: lastRound?.outcome ?? null,
    aName: "You",
    bName: "Computer",
  });

  function handleDifficulty(next) {
    setDifficulty(next);
    reset();
  }

  let message = "";
  if (lastRound) {
    if (lastRound.outcome === "draw") {
      message = "Game was draw, play again!";
    } else if (lastRound.outcome === "win") {
      message = `You win! Your ${labelChoice(lastRound.aChoice)} beats ${labelChoice(lastRound.bChoice)}`;
    } else {
      message = `You lost. ${labelChoice(lastRound.bChoice)} beats your ${labelChoice(lastRound.aChoice)}`;
    }
  }

  return (
    <main className="app-shell">
      <div className="page-header">
        <h1>Vs Computer</h1>
        <Link href="/" className="back-link">
          ← Modes
        </Link>
      </div>

      <p className="tagline" style={{ marginBottom: "1rem" }}>
        Pick rock, paper, or scissors. Changing difficulty resets the score.
      </p>

      <DifficultyPicker value={difficulty} onChange={handleDifficulty} />

      <div className="meta-row">
        <span className="pill">
          Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
        </span>
      </div>

      <ScoreBoard
        aLabel="You"
        bLabel="Computer"
        aScore={score.a}
        bScore={score.b}
      />

      <ChoicePicker onPick={play} />

      {lastRound && (
        <RoundResultBanner
          aLabel="You"
          bLabel="Computer"
          aChoice={lastRound.aChoice}
          bChoice={lastRound.bChoice}
          outcome={lastRound.outcome}
          message={message}
        />
      )}

      <div className="actions">
        <button type="button" className="btn btn-ghost" onClick={reset}>
          Reset scores
        </button>
      </div>
    </main>
  );
}
