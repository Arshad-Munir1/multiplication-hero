import { useEffect, useState } from 'react';
import useGameEngine from '../../hooks/useGameEngine';
import useKeyboardInput from '../../hooks/useKeyboardInput';
import useAudio from '../../hooks/useAudio';
import { DIFFICULTIES, LANE_KEYS } from '../../game/difficultyConfig';
import ProblemPrompt from './ProblemPrompt';
import NoteLane from './NoteLane';
import HitZone from './HitZone';
import ScoreBoard from './ScoreBoard';
import FeedbackPopup from './FeedbackPopup';
import '../../styles/game.css';

function getLaneResolutionKind(state, laneIndex) {
  if (state.status !== 'roundResolved' || !state.round || !state.lastJudgment) return null;
  const { judgment, laneIndex: tappedLane } = state.lastJudgment;
  const isCorrectLane = laneIndex === state.round.correctLaneIndex;
  const isTappedLane = laneIndex === tappedLane;

  if (isCorrectLane && judgment !== 'miss') return 'hit';
  if (isCorrectLane && judgment === 'miss') return 'revealed';
  if (isTappedLane && judgment === 'miss') return 'wrong';
  return 'fade';
}

export default function Game({ difficulty, onExit, onGameOver }) {
  const { state, startSession, handleLaneHit, reset } = useGameEngine();
  const { play } = useAudio();
  const [hitZoneFlash, setHitZoneFlash] = useState(false);
  const [comboPulsing, setComboPulsing] = useState(false);

  useKeyboardInput(handleLaneHit, state.status === 'playing');

  useEffect(() => {
    startSession(difficulty);
    return () => reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  useEffect(() => {
    if (!state.lastJudgment) return undefined;
    play(state.lastJudgment.judgment);

    if (state.lastJudgment.judgment !== 'miss') {
      setHitZoneFlash(true);
      const timer = setTimeout(() => setHitZoneFlash(false), 350);
      return () => clearTimeout(timer);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.resolutionId]);

  useEffect(() => {
    if (!state.milestone) return undefined;
    play('combo');
    setComboPulsing(true);
    const timer = setTimeout(() => setComboPulsing(false), 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.resolutionId]);

  useEffect(() => {
    if (state.status === 'finished' && state.summary) {
      onGameOver(state.summary);
    }
  }, [state.status, state.summary, onGameOver]);

  const config = DIFFICULTIES[difficulty];

  return (
    <div className="game-screen">
      <div className="game-top-bar">
        <button className="exit-button" type="button" onClick={onExit}>
          Quit
        </button>
        <ScoreBoard
          score={state.score}
          combo={state.combo}
          roundNumber={state.roundNumber}
          totalRounds={state.totalRounds}
          pulsing={comboPulsing}
        />
      </div>

      {state.round && <ProblemPrompt a={state.round.a} b={state.round.b} />}

      <div className="playfield">
        {state.round &&
          state.round.laneValues.map((value, laneIndex) => (
            <NoteLane
              key={laneIndex}
              laneIndex={laneIndex}
              keyLabel={LANE_KEYS[laneIndex]}
              value={value}
              travelDurationMs={config.travelDurationMs}
              roundKey={state.roundNumber}
              resolutionKind={getLaneResolutionKind(state, laneIndex)}
              onLaneHit={handleLaneHit}
            />
          ))}
        <HitZone flash={hitZoneFlash} />
        {state.status === 'roundResolved' && state.lastJudgment && (
          <FeedbackPopup judgment={state.lastJudgment.judgment} popKey={state.resolutionId} />
        )}
        {comboPulsing && <div className="milestone-banner">{state.combo}x STREAK!</div>}
      </div>
    </div>
  );
}
