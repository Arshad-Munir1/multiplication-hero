import { useEffect } from 'react';
import { LANE_KEYS } from '../game/difficultyConfig';

export default function useKeyboardInput(onLaneHit, enabled) {
  useEffect(() => {
    if (!enabled) return undefined;

    function handleKeyDown(event) {
      if (event.repeat) return;
      const key = event.key.toUpperCase();
      const laneIndex = LANE_KEYS.indexOf(key);
      if (laneIndex === -1) return;
      onLaneHit(laneIndex, performance.now());
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onLaneHit, enabled]);
}
