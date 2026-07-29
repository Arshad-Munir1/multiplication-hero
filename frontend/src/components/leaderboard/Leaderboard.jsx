import { useEffect, useState } from 'react';
import { fetchTopScores } from '../../api/scoresApi';
import LeaderboardRow from './LeaderboardRow';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';

const FILTERS = [
  { value: undefined, label: 'All' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
  { value: 'mixed', label: 'Mixed' },
];

export default function Leaderboard() {
  const [difficulty, setDifficulty] = useState(undefined);
  const [scores, setScores] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    fetchTopScores({ limit: 20, difficulty })
      .then((data) => {
        if (cancelled) return;
        setScores(data.scores);
        setStatus('ready');
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Could not load leaderboard.');
        setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [difficulty]);

  return (
    <div className="leaderboard-list">
      <div className="difficulty-filter">
        {FILTERS.map((filter) => (
          <button
            key={filter.label}
            type="button"
            className={`filter-chip${difficulty === filter.value ? ' active' : ''}`}
            onClick={() => setDifficulty(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {status === 'loading' && <LoadingSpinner />}
      {status === 'error' && <ErrorMessage message={error} />}
      {status === 'ready' && scores.length === 0 && (
        <div className="empty-state">No scores yet — be the first!</div>
      )}
      {status === 'ready' &&
        scores.map((entry) => <LeaderboardRow key={entry.id} entry={entry} />)}
    </div>
  );
}
