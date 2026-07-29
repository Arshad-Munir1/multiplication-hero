import { DIFFICULTIES, LANE_COUNT } from './difficultyConfig';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = randInt(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateProblem(difficultyKey) {
  const config = DIFFICULTIES[difficultyKey] || DIFFICULTIES.medium;
  let maxTable = config.maxTable;

  if (difficultyKey === 'mixed') {
    // vary how hard each round is, rather than varying fall speed
    maxTable = Math.random() < 0.5 ? randInt(1, 6) : randInt(7, 12);
  }

  const a = randInt(1, maxTable);
  const b = randInt(1, 12);
  return { a, b, answer: a * b };
}

export function generateDistractors(a, b, answer) {
  const candidates = new Set(
    [
      answer + a,
      answer - a,
      answer + b,
      answer - b,
      (a + 1) * b,
      (a - 1) * b,
      a * (b + 1),
      a * (b - 1),
      answer + 10,
      answer - 10,
      a * b + (a > b ? a : b),
    ].filter((n) => Number.isFinite(n) && n > 0 && n !== answer),
  );

  let pool = shuffle([...candidates]);

  // top up with nearby random values if the pool is too small (e.g. tiny tables)
  let attempts = 0;
  while (pool.length < 3 && attempts < 50) {
    const jitter = randInt(-8, 8);
    const candidate = answer + jitter;
    if (candidate > 0 && candidate !== answer && !pool.includes(candidate)) {
      pool.push(candidate);
    }
    attempts += 1;
  }

  return pool.slice(0, 3);
}

export function buildRound(difficultyKey) {
  const { a, b, answer } = generateProblem(difficultyKey);
  const distractors = generateDistractors(a, b, answer);
  const values = shuffle([answer, ...distractors]).slice(0, LANE_COUNT);

  // guarantee the correct answer made it into the lane set
  if (!values.includes(answer)) {
    values[randInt(0, values.length - 1)] = answer;
  }

  const correctLaneIndex = values.indexOf(answer);

  return { a, b, answer, laneValues: values, correctLaneIndex };
}
