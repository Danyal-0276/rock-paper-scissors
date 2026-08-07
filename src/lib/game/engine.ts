import type { Choice, RoundOutcome, RoundResult, Score, Seat } from "./types";

/** What beats what — from original main.js rules */
const BEATS: Record<Choice, Choice> = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

export function beats(a: Choice, b: Choice): boolean {
  return BEATS[a] === b;
}

export function losesTo(choice: Choice): Choice {
  if (choice === "rock") return "paper";
  if (choice === "paper") return "scissors";
  return "rock";
}

export function whatLosesTo(choice: Choice): Choice {
  // Returns the choice that loses against `choice` (i.e. what choice beats)
  return BEATS[choice];
}

/**
 * Resolve a round from player A's perspective.
 * outcome win = A wins, lose = B wins.
 */
export function resolveRound(aChoice: Choice, bChoice: Choice): RoundResult {
  if (aChoice === bChoice) {
    return { aChoice, bChoice, outcome: "draw", winner: null };
  }
  const aWins = beats(aChoice, bChoice);
  return {
    aChoice,
    bChoice,
    outcome: aWins ? "win" : "lose",
    winner: aWins ? "A" : "B",
  };
}

export function applyScore(score: Score, result: RoundResult): Score {
  if (result.outcome === "draw") return { ...score };
  if (result.winner === "A") return { a: score.a + 1, b: score.b };
  return { a: score.a, b: score.b + 1 };
}

export function emptyScore(): Score {
  return { a: 0, b: 0 };
}

export function outcomeForSeat(
  result: RoundResult,
  seat: Seat
): RoundOutcome {
  if (result.outcome === "draw") return "draw";
  if (result.winner === seat) return "win";
  return "lose";
}
