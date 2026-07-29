import { JUDGMENTS } from './timingWindows';

const BASE_POINTS = {
  [JUDGMENTS.PERFECT]: 100,
  [JUDGMENTS.GOOD]: 50,
  [JUDGMENTS.MISS]: 0,
};

export function getMultiplier(combo) {
  return Math.min(4, Math.floor(combo / 5) + 1);
}

export function isComboMilestone(combo) {
  return combo > 0 && combo % 5 === 0;
}

export function scoreJudgment(judgment, comboBeforeThisHit) {
  const isHit = judgment !== JUDGMENTS.MISS;
  const nextCombo = isHit ? comboBeforeThisHit + 1 : 0;
  const multiplier = getMultiplier(comboBeforeThisHit);
  const points = BASE_POINTS[judgment] * multiplier;

  return {
    points,
    nextCombo,
    multiplier,
    milestoneHit: isHit && isComboMilestone(nextCombo),
  };
}
