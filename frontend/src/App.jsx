import { useCallback, useState } from 'react';
import HomeScreen from './components/screens/HomeScreen';
import DifficultySelect from './components/screens/DifficultySelect';
import GameOverScreen from './components/screens/GameOverScreen';
import LeaderboardScreen from './components/screens/LeaderboardScreen';
import Game from './components/game/Game';
import './styles/screens.css';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [difficulty, setDifficulty] = useState('medium');
  const [summary, setSummary] = useState(null);

  const goHome = useCallback(() => setScreen('home'), []);
  const goDifficulty = useCallback(() => setScreen('difficulty'), []);
  const goLeaderboard = useCallback(() => setScreen('leaderboard'), []);

  const startGame = useCallback((chosenDifficulty) => {
    setDifficulty(chosenDifficulty);
    setScreen('game');
  }, []);

  const handleGameOver = useCallback((sessionSummary) => {
    setSummary(sessionSummary);
    setScreen('gameOver');
  }, []);

  const playAgain = useCallback(() => setScreen('difficulty'), []);

  return (
    <div className="app-shell">
      {screen === 'home' && <HomeScreen onPlay={goDifficulty} onViewLeaderboard={goLeaderboard} />}

      {screen === 'difficulty' && <DifficultySelect onStart={startGame} onBack={goHome} />}

      {screen === 'game' && <Game difficulty={difficulty} onExit={goHome} onGameOver={handleGameOver} />}

      {screen === 'gameOver' && summary && (
        <GameOverScreen summary={summary} onPlayAgain={playAgain} onHome={goHome} />
      )}

      {screen === 'leaderboard' && <LeaderboardScreen onBack={goHome} />}
    </div>
  );
}
