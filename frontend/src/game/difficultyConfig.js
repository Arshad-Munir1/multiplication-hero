export const DIFFICULTIES = {
  easy: {
    label: 'Easy',
    description: 'Tables 1-5 · slow & steady',
    maxTable: 5,
    travelDurationMs: 3200,
    perfectWindowMs: 120,
    goodWindowMs: 280,
  },
  medium: {
    label: 'Medium',
    description: 'Tables 1-10 · a solid challenge',
    maxTable: 10,
    travelDurationMs: 2600,
    perfectWindowMs: 100,
    goodWindowMs: 240,
  },
  hard: {
    label: 'Hard',
    description: 'Tables 1-12 · fast & precise',
    maxTable: 12,
    travelDurationMs: 2000,
    perfectWindowMs: 80,
    goodWindowMs: 200,
  },
  mixed: {
    label: 'Mixed',
    description: 'Tables 1-12 · every round is a surprise',
    maxTable: 12,
    travelDurationMs: 2600,
    perfectWindowMs: 100,
    goodWindowMs: 240,
  },
};

export const ROUNDS_PER_SESSION = 20;
export const ROUND_GAP_MS = 550;
export const LANE_COUNT = 4;
export const LANE_KEYS = ['A', 'S', 'D', 'F'];
