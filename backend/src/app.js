import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import config from './config/index.js';
import logger from './utils/logger.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/health.js';
import websiteRoutes from './modules/website/routes.js';
import authRoutes from './modules/auth/routes.js';
import projectRoutes from './modules/projects/routes.js';
import financeRoutes from './modules/finance/routes.js';
import hrRoutes from './modules/hr/routes.js';

const app = express();

// Security
app.use(helmet({
  contentSecurityPolicy: false, // adjust for production
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// CORS
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Logging
if (config.env === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: (msg) => logger.info(msg.trim()) },
  }));
}

// Rate limiting
app.use(globalLimiter);

// API routes
app.use(`${config.apiPrefix}/health`, healthRoutes);
app.use(`${config.apiPrefix}/website`, websiteRoutes);
app.use(`${config.apiPrefix}/auth`, authRoutes);
app.use(`${config.apiPrefix}/projects`, projectRoutes);
app.use(`${config.apiPrefix}/finance`, financeRoutes);
app.use(`${config.apiPrefix}/hr`, hrRoutes);

// Root
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'VELORA Group Construction Management Platform API',
    version: '0.1.0',
    docs: `${config.apiPrefix}/health/version`,
  });
});

// 404 and error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
