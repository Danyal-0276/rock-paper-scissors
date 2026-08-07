import { losesTo, whatLosesTo } from "./engine.js";
import { CHOICES } from "./types.js";

function randomChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

function mostFrequent(history) {
  if (history.length === 0) return null;
  const counts = { rock: 0, paper: 0, scissors: 0 };
  for (const c of history) counts[c] += 1;
  let best = "rock";
  let bestCount = -1;
  for (const c of CHOICES) {
    if (counts[c] > bestCount) {
      best = c;
      bestCount = counts[c];
    }
  }
  return best;
}

export function pickAiChoice(difficulty, playerHistory) {
  const last = playerHistory[playerHistory.length - 1];

  if (difficulty === "easy") {
    if (last && Math.random() < 0.4) return whatLosesTo(last);
    return randomChoice();
  }

  if (difficulty === "hard") {
    const recent = playerHistory.slice(-8);
    const freq = mostFrequent(recent);
    if (freq) return losesTo(freq);
    return randomChoice();
  }

  return randomChoice();
}
