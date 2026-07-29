const knex = require('../db/knex');

function toApiShape(row) {
  return {
    id: row.id,
    nickname: row.nickname,
    score: row.score,
    difficulty: row.difficulty,
    maxCombo: row.max_combo,
    accuracy: row.accuracy,
    mode: row.mode,
    createdAt: row.created_at,
  };
}

async function createScore({ nickname, score, difficulty, maxCombo, accuracy }) {
  const [id] = await knex('scores')
    .insert({
      nickname,
      score,
      difficulty,
      max_combo: maxCombo,
      accuracy,
      mode: 'classic',
    })
    .returning('id');

  // sqlite3 returns the raw id, pg returns { id } when using .returning('id')
  const insertedId = typeof id === 'object' ? id.id : id;

  const row = await knex('scores').where({ id: insertedId }).first();
  return toApiShape(row);
}

async function getTopScores({ limit, difficulty }) {
  let query = knex('scores').select('*').orderBy('score', 'desc').limit(limit);

  if (difficulty) {
    query = query.where({ difficulty });
  }

  const rows = await query;
  return rows.map((row, index) => ({ ...toApiShape(row), rank: index + 1 }));
}

module.exports = { createScore, getTopScores };
