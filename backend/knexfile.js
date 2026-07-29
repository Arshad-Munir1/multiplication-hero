require('dotenv').config();
const path = require('path');

const usesPostgres = process.env.DB_CLIENT === 'pg';

const development = {
  client: usesPostgres ? 'pg' : 'sqlite3',
  connection: usesPostgres
    ? process.env.DATABASE_URL
    : {
        filename: process.env.DB_FILENAME
          ? path.resolve(__dirname, process.env.DB_FILENAME)
          : path.join(__dirname, 'data', 'dev.sqlite3'),
      },
  useNullAsDefault: !usesPostgres,
  migrations: {
    directory: path.join(__dirname, 'migrations'),
  },
  seeds: {
    directory: path.join(__dirname, 'seeds'),
  },
};

const production = {
  client: 'pg',
  connection: process.env.DATABASE_URL,
  migrations: {
    directory: path.join(__dirname, 'migrations'),
  },
};

module.exports = { development, production };
