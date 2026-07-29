import { submitScore } from '../../api/scoresApi';
import NicknameEntry from '../shared/NicknameEntry';
import Button from '../shared/Button';

export default function GameOverScreen({ summary, onPlayAgain, onHome }) {
  function handleSubmit(nickname) {
    return submitScore({
      nickname,
      score: summary.score,
      difficulty: summary.difficulty,
      maxCombo: summary.maxCombo,
      accuracy: summary.accuracy,
    });
  }

  return (
    <div className="screen">
      <h1 className="title" style={{ fontSize: '1.8rem' }}>
        Session complete
      </h1>

      <div className="game-over-summary">
        <div className="stat">
          <div className="stat-label">Score</div>
          <div className="stat-value">{summary.score}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Max Combo</div>
          <div className="stat-value">{summary.maxCombo}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Accuracy</div>
          <div className="stat-value">{summary.accuracy}%</div>
        </div>
      </div>

      <NicknameEntry onSubmit={handleSubmit} />

      <div className="button-stack">
        <Button variant="primary" full onClick={onPlayAgain}>
          Play Again
        </Button>
        <Button variant="secondary" full onClick={onHome}>
          Home
        </Button>
      </div>
    </div>
  );
}
