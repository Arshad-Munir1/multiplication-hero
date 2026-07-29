const config = require('./config/env');
const createApp = require('./app');

const app = createApp();

app.listen(config.port, () => {
  console.log(`Multiplication Hero backend listening on port ${config.port} (${config.nodeEnv})`);
});
