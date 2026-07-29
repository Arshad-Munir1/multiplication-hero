import Leaderboard from '../leaderboard/Leaderboard';
import Button from '../shared/Button';

export default function LeaderboardScreen({ onBack }) {
  return (
    <div className="screen">
      <h1 className="title" style={{ fontSize: '1.8rem' }}>
        Leaderboard
      </h1>
      <Leaderboard />
      <Button variant="secondary" full onClick={onBack}>
        Back
      </Button>
    </div>
  );
}
