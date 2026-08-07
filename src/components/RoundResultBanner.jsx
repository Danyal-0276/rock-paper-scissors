"use client";

import { ChoiceIcon } from "./ChoiceIcon";
import { labelChoice } from "@/lib/game/types";

export function RoundResultBanner({
  aLabel,
  bLabel,
  aChoice,
  bChoice,
  outcome,
  message,
}) {
  return (
    <div className="reveal-panel">
      <div className="reveal-row">
        <div className="reveal-side">
          <span className="who">{aLabel}</span>
          <div className="reveal-icon">
            <ChoiceIcon choice={aChoice} />
          </div>
          <span className="who">{labelChoice(aChoice)}</span>
        </div>
        <span className="vs-badge">VS</span>
        <div className="reveal-side">
          <span className="who">{bLabel}</span>
          <div className="reveal-icon">
            <ChoiceIcon choice={bChoice} />
          </div>
          <span className="who">{labelChoice(bChoice)}</span>
        </div>
      </div>
      <p className={`msg ${outcome}`}>{message}</p>
    </div>
  );
}
