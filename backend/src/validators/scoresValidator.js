const DIFFICULTIES = ['easy', 'medium', 'hard', 'mixed'];
const NICKNAME_PATTERN = /^[a-zA-Z0-9 _.-]{1,20}$/;

function validateScorePayload(body) {
  const details = [];
  const nickname = typeof body.nickname === 'string' ? body.nickname.trim() : '';
  const { score, difficulty, maxCombo, accuracy } = body;

  if (!NICKNAME_PATTERN.test(nickname)) {
    details.push('nickname must be 1-20 characters (letters, numbers, spaces, _.- only)');
  }

  if (!Number.isInteger(score) || score < 0 || score > 1000000) {
    details.push('score must be an integer between 0 and 1000000');
  }

  if (!DIFFICULTIES.includes(difficulty)) {
    details.push(`difficulty must be one of: ${DIFFICULTIES.join(', ')}`);
  }

  if (!Number.isInteger(maxCombo) || maxCombo < 0 || maxCombo > 9999) {
    details.push('maxCombo must be an integer between 0 and 9999');
  }

  if (accuracy !== undefined && accuracy !== null) {
    if (typeof accuracy !== 'number' || Number.isNaN(accuracy) || accuracy < 0 || accuracy > 100) {
      details.push('accuracy must be a number between 0 and 100');
    }
  }

  return {
    valid: details.length === 0,
    details,
    value: {
      nickname,
      score,
      difficulty,
      maxCombo,
      accuracy: accuracy === undefined ? null : accuracy,
    },
  };
}

function validateTopQuery(query) {
  const details = [];
  let limit = 20;
  let difficulty;

  if (query.limit !== undefined) {
    limit = Number.parseInt(query.limit, 10);
    if (!Number.isInteger(limit) || limit < 1) {
      details.push('limit must be a positive integer');
      limit = 20;
    } else {
      limit = Math.min(limit, 100);
    }
  }

  if (query.difficulty !== undefined) {
    difficulty = query.difficulty;
    if (!DIFFICULTIES.includes(difficulty)) {
      details.push(`difficulty must be one of: ${DIFFICULTIES.join(', ')}`);
    }
  }

  return { valid: details.length === 0, details, value: { limit, difficulty } };
}

module.exports = { validateScorePayload, validateTopQuery, DIFFICULTIES };
