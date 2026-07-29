exports.up = function up(knex) {
  return knex.schema.createTable('scores', (table) => {
    table.increments('id').primary();
    table.string('nickname', 20).notNullable();
    table.integer('score').notNullable();
    table.string('difficulty', 10).notNullable();
    table.integer('max_combo').notNullable().defaultTo(0);
    table.float('accuracy').nullable();
    table.string('mode', 20).notNullable().defaultTo('classic');
    table.integer('player_id').nullable();
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());

    table.index(['difficulty', 'score']);
  });
};

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('scores');
};
