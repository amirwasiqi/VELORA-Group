import app from './app.js';
import config from './config/index.js';
import logger from './utils/logger.js';
import { testConnection } from './config/database.js';
import fs from 'fs';
import path from 'path';

async function start() {
  try {
    // Ensure first-login-records directory exists
    const recordsPath = path.resolve(config.firstLoginRecordsPath);
    if (!fs.existsSync(recordsPath)) {
      fs.mkdirSync(recordsPath, { recursive: true });
      logger.info(`Created first-login-records directory at ${recordsPath}`);
    }

    // Test database
    const dbInfo = await testConnection();
    logger.info(`Connected to PostgreSQL database: ${dbInfo.db}`);

    const server = app.listen(config.port, () => {
      logger.info(`VELORA Group API listening on port ${config.port}`);
      logger.info(`Environment: ${config.env}`);
      logger.info(`API prefix: ${config.apiPrefix}`);
      logger.info(`CORS origin: ${config.corsOrigin}`);
    });

    // Graceful shutdown
    const shutdown = (signal) => {
      logger.info(`${signal} received. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (err) {
    logger.error('Failed to start server', { error: err.message, stack: err.stack });
    process.exit(1);
  }
}

start();
