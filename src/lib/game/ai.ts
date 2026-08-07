import { losesTo, whatLosesTo } from "./engine";
import { CHOICES, type Choice, type Difficulty } from "./types";

function randomChoice(): Choice {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)]!;
}

function mostFrequent(history: Choice[]): Choice | null {
  if (history.length === 0) return null;
  const counts: Record<Choice, number> = {
    rock: 0,
    paper: 0,
    scissors: 0,
  };
  for (const c of history) counts[c] += 1;
  let best: Choice = "rock";
  let bestCount = -1;
  for (const c of CHOICES) {
    if (counts[c]! > bestCount) {
      best = c;
      bestCount = counts[c]!;
    }
  }
  return best;
}

/**
 * Easy: often picks what loses to the player's last choice (~40%), else random.
 * Normal: pure random (original genCompChoice).
 * Hard: counters the player's most frequent recent choice (last 8).
 */
export function pickAiChoice(
  difficulty: Difficulty,
  playerHistory: Choice[]
): Choice {
  const last = playerHistory[playerHistory.length - 1];

  if (difficulty === "easy") {
    if (last && Math.random() < 0.4) {
      return whatLosesTo(last);
    }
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
