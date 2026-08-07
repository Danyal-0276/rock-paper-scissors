"use client";

import { CHOICES } from "@/lib/game/types";
import { ChoiceButton } from "./ChoiceButton";

export function ChoicePicker({ disabled, selected, onPick }) {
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
