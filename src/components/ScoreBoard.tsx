interface ScoreBoardProps {
  aLabel: string;
  bLabel: string;
  aScore: number;
  bScore: number;
}

export function ScoreBoard({
  aLabel,
  bLabel,
  aScore,
  bScore,
}: ScoreBoardProps) {
  return (
    <div className="score-board" aria-live="polite">
      <div className="score-card">
        <span className="label">{aLabel}</span>
        <span className="value">{aScore}</span>
      </div>
      <div className="score-card">
        <span className="label">{bLabel}</span>
        <span className="value">{bScore}</span>
      </div>
    </div>
  );
}
