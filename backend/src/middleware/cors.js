const cors = require('cors');
const config = require('../config/env');

const corsMiddleware = cors({
  origin: config.frontendOrigins,
});

module.exports = corsMiddleware;
