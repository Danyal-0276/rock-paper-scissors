const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

export function beats(a, b) {
  return BEATS[a] === b;
}

export function losesTo(choice) {
  if (choice === "rock") return "paper";
  if (choice === "paper") return "scissors";
  return "rock";
}

export function whatLosesTo(choice) {
  return BEATS[choice];
}

export function resolveRound(aChoice, bChoice) {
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

export function applyScore(score, result) {
  if (result.outcome === "draw") return { ...score };
  if (result.winner === "A") return { a: score.a + 1, b: score.b };
  return { a: score.a, b: score.b + 1 };
}

export function emptyScore() {
  return { a: 0, b: 0 };
}

export function outcomeForSeat(result, seat) {
  if (result.outcome === "draw") return "draw";
  if (result.winner === seat) return "win";
  return "lose";
}
