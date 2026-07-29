import { apiGet, apiPost } from './apiClient';

export function submitScore({ nickname, score, difficulty, maxCombo, accuracy }) {
  return apiPost('/scores', { nickname, score, difficulty, maxCombo, accuracy });
}

export function fetchTopScores({ limit = 20, difficulty } = {}) {
  const params = new URLSearchParams();
  params.set('limit', String(limit));
  if (difficulty) params.set('difficulty', difficulty);
  return apiGet(`/scores/top?${params.toString()}`);
}
