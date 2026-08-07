export function ScoreBoard({ aLabel, bLabel, aScore, bScore }) {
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
