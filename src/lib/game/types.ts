export type Choice = "rock" | "paper" | "scissors";
export type Difficulty = "easy" | "normal" | "hard";
export type RoundOutcome = "win" | "lose" | "draw";
export type Seat = "A" | "B";

export type Score = {
  a: number;
  b: number;
};

export type RoundResult = {
  aChoice: Choice;
  bChoice: Choice;
  outcome: RoundOutcome; // from A's perspective (A win / A lose / draw)
  winner: Seat | null;
};

export const CHOICES: Choice[] = ["rock", "paper", "scissors"];

export function labelChoice(c: Choice): string {
  return c.charAt(0).toUpperCase() + c.slice(1);
}
