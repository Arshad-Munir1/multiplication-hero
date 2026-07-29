exports.seed = async function seed(knex) {
  await knex('scores').del();
  await knex('scores').insert([
    { nickname: 'ACE', score: 5400, difficulty: 'hard', max_combo: 22, accuracy: 95.0 },
    { nickname: 'RIFF', score: 4200, difficulty: 'hard', max_combo: 18, accuracy: 91.5 },
    { nickname: 'MATHWIZ', score: 3100, difficulty: 'medium', max_combo: 14, accuracy: 88.0 },
    { nickname: 'STARTER', score: 1500, difficulty: 'easy', max_combo: 9, accuracy: 80.0 },
  ]);
};
