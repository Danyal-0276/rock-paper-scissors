"use client";

import { CHOICES, type Choice } from "@/lib/game/types";
import { ChoiceButton } from "./ChoiceButton";

interface ChoicePickerProps {
  disabled?: boolean;
  selected?: Choice | null;
  onPick: (choice: Choice) => void;
}

export function ChoicePicker({
  disabled,
  selected,
  onPick,
}: ChoicePickerProps) {
  return (
    <div className="choices" role="group" aria-label="Choose rock, paper, or scissors">
      {CHOICES.map((c) => (
        <ChoiceButton
          key={c}
          choice={c}
          selected={selected === c}
          disabled={disabled}
          onClick={onPick}
        />
      ))}
    </div>
  );
}
