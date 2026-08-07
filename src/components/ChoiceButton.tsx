"use client";

import { ChoiceIcon } from "./ChoiceIcon";
import type { Choice } from "@/lib/game/types";
import { labelChoice } from "@/lib/game/types";

interface ChoiceButtonProps {
  choice: Choice;
  selected?: boolean;
  disabled?: boolean;
  onClick: (choice: Choice) => void;
}

export function ChoiceButton({
  choice,
  selected,
  disabled,
  onClick,
}: ChoiceButtonProps) {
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
