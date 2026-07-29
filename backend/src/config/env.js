// override: true ensures backend/.env is authoritative even if the parent
// process (e.g. a dev-server launcher) already exported a same-named var
// such as PORT for an unrelated process in the same tree.
require('dotenv').config({ override: true });

const config = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendOrigins: (process.env.FRONTEND_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};

module.exports = config;
