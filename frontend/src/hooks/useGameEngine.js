import { useCallback, useEffect, useReducer, useRef } from 'react';
import { DIFFICULTIES, ROUNDS_PER_SESSION, ROUND_GAP_MS } from '../game/difficultyConfig';
import { buildRound } from '../game/problemGenerator';
import { classifyTiming, JUDGMENTS } from '../game/timingWindows';
import { scoreJudgment } from '../game/scoring';

const initialState = {
  status: 'idle', // idle | playing | roundResolved | finished
  difficulty: 'medium',
  roundNumber: 0,
  round: null,
  score: 0,
  combo: 0,
  maxCombo: 0,
  correctHits: 0,
  totalRounds: ROUNDS_PER_SESSION,
  lastJudgment: null,
  milestone: false,
  resolutionId: 0,
  summary: null,
};

function makeRound(difficultyKey) {
  const now = performance.now();
  const config = DIFFICULTIES[difficultyKey];
  const built = buildRound(difficultyKey);
  return {
    ...built,
    spawnTime: now,
    targetTime: now + config.travelDurationMs,
    missDeadline: now + config.travelDurationMs + config.goodWindowMs,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...initialState,
        status: 'playing',
        difficulty: action.difficulty,
        roundNumber: 1,
        round: makeRound(action.difficulty),
      };

    case 'RESOLVE_ROUND': {
      if (state.status !== 'playing') return state;
      const { judgment, laneIndex } = action;
      const { points, nextCombo, milestoneHit } = scoreJudgment(judgment, state.combo);
      const isHit = judgment !== JUDGMENTS.MISS;

      return {
        ...state,
        status: 'roundResolved',
        score: state.score + points,
        combo: nextCombo,
        maxCombo: Math.max(state.maxCombo, nextCombo),
        correctHits: state.correctHits + (isHit ? 1 : 0),
        lastJudgment: { judgment, laneIndex },
        milestone: milestoneHit,
        resolutionId: state.resolutionId + 1,
      };
    }

    case 'NEXT_ROUND': {
      if (state.status !== 'roundResolved') return state;

      if (state.roundNumber >= state.totalRounds) {
        const accuracy = (state.correctHits / state.totalRounds) * 100;
        return {
          ...state,
          status: 'finished',
          round: null,
          summary: {
            score: state.score,
            maxCombo: state.maxCombo,
            accuracy: Math.round(accuracy * 10) / 10,
            difficulty: state.difficulty,
          },
        };
      }

      return {
        ...state,
        status: 'playing',
        roundNumber: state.roundNumber + 1,
        round: makeRound(state.difficulty),
        milestone: false,
      };
    }

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

export default function useGameEngine() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const missTimerRef = useRef(null);
  const gapTimerRef = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const clearTimers = useCallback(() => {
    if (missTimerRef.current) clearTimeout(missTimerRef.current);
    if (gapTimerRef.current) clearTimeout(gapTimerRef.current);
    missTimerRef.current = null;
    gapTimerRef.current = null;
  }, []);

  const handleLaneHit = useCallback((laneIndex, timestamp) => {
    const current = stateRef.current;
    if (current.status !== 'playing' || !current.round) return;

    if (missTimerRef.current) {
      clearTimeout(missTimerRef.current);
      missTimerRef.current = null;
    }

    const { round, difficulty } = current;
    let judgment;
    if (laneIndex !== round.correctLaneIndex) {
      judgment = JUDGMENTS.MISS;
    } else {
      const delta = timestamp - round.targetTime;
      judgment = classifyTiming(delta, DIFFICULTIES[difficulty]);
    }

    dispatch({ type: 'RESOLVE_ROUND', judgment, laneIndex });
  }, []);

  const startSession = useCallback((difficulty) => {
    clearTimers();
    dispatch({ type: 'START_SESSION', difficulty });
  }, [clearTimers]);

  const reset = useCallback(() => {
    clearTimers();
    dispatch({ type: 'RESET' });
  }, [clearTimers]);

  // schedule auto-miss when a fresh round spawns
  useEffect(() => {
    if (state.status !== 'playing' || !state.round) return undefined;

    const msUntilDeadline = Math.max(0, state.round.missDeadline - performance.now());
    missTimerRef.current = setTimeout(() => {
      handleLaneHit(-1, performance.now());
    }, msUntilDeadline);

    return () => {
      if (missTimerRef.current) clearTimeout(missTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.round, state.status]);

  // schedule the next round after a brief gap once resolved
  useEffect(() => {
    if (state.status !== 'roundResolved') return undefined;

    gapTimerRef.current = setTimeout(() => {
      dispatch({ type: 'NEXT_ROUND' });
    }, ROUND_GAP_MS);

    return () => {
      if (gapTimerRef.current) clearTimeout(gapTimerRef.current);
    };
  }, [state.status, state.resolutionId]);

  useEffect(() => clearTimers, [clearTimers]);

  return { state, startSession, handleLaneHit, reset };
}
