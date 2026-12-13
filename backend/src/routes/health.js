import { Router } from 'express';
import { testConnection } from '../config/database.js';
import { success, error } from '../utils/apiResponse.js';
import config from '../config/index.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const db = await testConnection();
    return success(res, {
      status: 'ok',
      environment: config.env,
      timestamp: new Date().toISOString(),
      database: {
        connected: true,
        name: db.db,
        serverTime: db.now,
      },
    }, 'VELORA Group API is healthy');
  } catch (err) {
    return error(res, 'Database connection failed', 503, { detail: err.message });
  }
});

router.get('/version', (req, res) => {
  return success(res, {
    name: 'VELORA Group Construction Management Platform',
    version: '0.1.0',
    phase: '1-2',
    modules: ['foundation', 'public-website-cms'],
  });
});

export default router;
