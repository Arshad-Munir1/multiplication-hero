const express = require('express');
const corsMiddleware = require('./middleware/cors');
const errorHandler = require('./middleware/errorHandler');
const scoresRoutes = require('./routes/scores.routes');
const healthRoutes = require('./routes/health.routes');

function createApp() {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.json());

  app.use('/api/scores', scoresRoutes);
  app.use('/api/health', healthRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: 'NotFound' });
  });

  app.use(errorHandler);

  return app;
}

module.exports = createApp;
