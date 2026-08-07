import type { Choice } from "@/lib/game/types";

interface ChoiceIconProps {
  choice: Choice;
  className?: string;
}

export function ChoiceIcon({ choice, className = "icon" }: ChoiceIconProps) {
  if (choice === "rock") {
    return (
      <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="rockGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
        </defs>
        <path
          fill="url(#rockGrad)"
          d="M18 40c-3-6 0-16 8-20 4-8 18-10 24-2 8 1 12 10 8 17-1 8-8 13-16 13H28c-5 0-9-3-10-8z"
        />
        <path
          fill="none"
          stroke="rgba(15,23,42,0.35)"
          strokeWidth="2"
          d="M24 34c3 2 7 1 9-2M36 28c2 4 7 5 11 2"
        />
      </svg>
    );
  }

  if (choice === "paper") {
    return (
      <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <rect
          x="16"
          y="10"
          width="32"
          height="44"
          rx="4"
          fill="url(#paperGrad)"
          stroke="rgba(15,23,42,0.25)"
          strokeWidth="2"
        />
        <path
          d="M38 10v10h10"
          fill="none"
          stroke="rgba(15,23,42,0.3)"
          strokeWidth="2"
        />
        <path
          d="M24 30h16M24 38h16M24 46h10"
          fill="none"
          stroke="rgba(15,23,42,0.28)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="sciGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#sciGrad)"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M20 18l24 28M44 18L20 46" />
        <circle cx="18" cy="16" r="5" fill="#94a3b8" stroke="none" />
        <circle cx="46" cy="16" r="5" fill="#94a3b8" stroke="none" />
        <circle cx="18" cy="48" r="5" fill="#64748b" stroke="none" />
        <circle cx="46" cy="48" r="5" fill="#64748b" stroke="none" />
      </g>
    </svg>
  );
}
