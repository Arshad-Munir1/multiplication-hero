export default function LeaderboardRow({ entry }) {
  return (
    <div className={`leaderboard-row rank-${entry.rank}`}>
      <div className="rank">#{entry.rank}</div>
      <div className="nickname">{entry.nickname}</div>
      <div className="difficulty-tag">{entry.difficulty}</div>
      <div className="score">{entry.score}</div>
    </div>
  );
}
