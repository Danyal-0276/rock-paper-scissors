"use client";

const OPTIONS = [
  { id: "easy", label: "Easy" },
  { id: "normal", label: "Normal" },
  { id: "hard", label: "Hard" },
];

export function DifficultyPicker({ value, onChange, disabled }) {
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
