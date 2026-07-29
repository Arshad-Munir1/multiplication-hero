export default function ScoreBoard({ score, combo, roundNumber, totalRounds, pulsing }) {
  return (
    <div className="scoreboard">
      <div>
        <div className="stat-label">Score</div>
        <div className="stat-value">{score}</div>
      </div>
      <div>
        <div className="stat-label">Combo</div>
        <div className={`stat-value combo-value${pulsing ? ' pulsing' : ''}`}>{combo}</div>
      </div>
      <div>
        <div className="stat-label">Round</div>
        <div className="round-counter">
          {roundNumber} / {totalRounds}
        </div>
      </div>
    </div>
  );
}
