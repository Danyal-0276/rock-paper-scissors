"use client";

import { ChoiceIcon } from "./ChoiceIcon";
import { labelChoice } from "@/lib/game/types";

export function ChoiceButton({ choice, selected, disabled, onClick }) {
  return (
    <button
      type="button"
      className={`choice-btn ${selected ? "selected" : ""}`}
      disabled={disabled}
      onClick={() => onClick(choice)}
      aria-label={labelChoice(choice)}
      aria-pressed={selected}
    >
      <ChoiceIcon choice={choice} />
      <span className="caption">{labelChoice(choice)}</span>
    </button>
  );
}
