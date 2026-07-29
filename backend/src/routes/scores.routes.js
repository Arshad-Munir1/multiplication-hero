const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const scoresController = require('../controllers/scores.controller');

const router = Router();

router.post('/', asyncHandler(scoresController.submitScore));
router.get('/top', asyncHandler(scoresController.getTopScores));

module.exports = router;
