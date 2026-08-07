"use client";

import type { Difficulty } from "@/lib/game/types";

const OPTIONS: { id: Difficulty; label: string }[] = [
  { id: "easy", label: "Easy" },
  { id: "normal", label: "Normal" },
  { id: "hard", label: "Hard" },
];

interface DifficultyPickerProps {
  value: Difficulty;
  onChange: (value: Difficulty) => void;
  disabled?: boolean;
}

export function DifficultyPicker({
  value,
  onChange,
  disabled,
}: DifficultyPickerProps) {
  return (
    <div className="difficulty-row" role="group" aria-label="Difficulty">
      {OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={`btn difficulty-btn ${value === opt.id ? "active" : "btn-ghost"}`}
          disabled={disabled}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
