import Button from '../shared/Button';

export default function HomeScreen({ onPlay, onViewLeaderboard }) {
  return (
    <div className="screen">
      <h1 className="title">Multiplication Hero</h1>
      <p className="subtitle">Hit the falling notes to the beat of your times tables.</p>
      <div className="button-stack">
        <Button variant="primary" full onClick={onPlay}>
          Play
        </Button>
        <Button variant="secondary" full onClick={onViewLeaderboard}>
          View Leaderboard
        </Button>
      </div>
    </div>
  );
}
