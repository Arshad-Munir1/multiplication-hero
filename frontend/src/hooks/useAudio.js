import { useCallback, useRef } from 'react';

// Synthesized SFX via the Web Audio API — no binary asset files to ship or fetch.
const SOUND_RECIPES = {
  perfect: [
    { freq: 880, start: 0, dur: 0.08, type: 'triangle', gain: 0.25 },
    { freq: 1320, start: 0.06, dur: 0.12, type: 'triangle', gain: 0.22 },
  ],
  good: [{ freq: 660, start: 0, dur: 0.1, type: 'triangle', gain: 0.2 }],
  miss: [{ freq: 140, start: 0, dur: 0.18, type: 'sawtooth', gain: 0.18 }],
  combo: [
    { freq: 660, start: 0, dur: 0.07, type: 'square', gain: 0.18 },
    { freq: 880, start: 0.06, dur: 0.07, type: 'square', gain: 0.18 },
    { freq: 1100, start: 0.12, dur: 0.14, type: 'square', gain: 0.2 },
  ],
  uiClick: [{ freq: 440, start: 0, dur: 0.05, type: 'sine', gain: 0.15 }],
};

export default function useAudio() {
  const ctxRef = useRef(null);

  const getContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const play = useCallback(
    (name) => {
      const recipe = SOUND_RECIPES[name];
      const ctx = getContext();
      if (!recipe || !ctx) return;

      recipe.forEach(({ freq, start, dur, type, gain }) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;

        const startTime = ctx.currentTime + start;
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

        osc.connect(gainNode).connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + dur + 0.02);
      });
    },
    [getContext],
  );

  return { play };
}
