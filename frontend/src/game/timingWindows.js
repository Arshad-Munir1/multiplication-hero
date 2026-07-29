export const JUDGMENTS = {
  PERFECT: 'perfect',
  GOOD: 'good',
  MISS: 'miss',
};

export function classifyTiming(deltaMs, { perfectWindowMs, goodWindowMs }) {
  const abs = Math.abs(deltaMs);
  if (abs <= perfectWindowMs) return JUDGMENTS.PERFECT;
  if (abs <= goodWindowMs) return JUDGMENTS.GOOD;
  return JUDGMENTS.MISS;
}
