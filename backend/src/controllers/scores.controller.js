const scoresRepository = require('../repositories/scoresRepository');
const { validateScorePayload, validateTopQuery } = require('../validators/scoresValidator');
const ApiError = require('../utils/ApiError');

async function submitScore(req, res) {
  const { valid, details, value } = validateScorePayload(req.body || {});
  if (!valid) {
    throw new ApiError(400, 'ValidationError', details);
  }

  const created = await scoresRepository.createScore(value);
  res.status(201).json(created);
}

async function getTopScores(req, res) {
  const { valid, details, value } = validateTopQuery(req.query || {});
  if (!valid) {
    throw new ApiError(400, 'ValidationError', details);
  }

  const scores = await scoresRepository.getTopScores(value);
  res.status(200).json({ scores });
}

module.exports = { submitScore, getTopScores };
