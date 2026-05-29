import express from 'express';
import cors from 'cors';

import { config } from './config/env.js';
import { buildApiRouter } from './interfaces/http/routes.js';
import { notFound } from './interfaces/http/middleware/notFound.js';
import { errorHandler } from './interfaces/http/middleware/errorHandler.js';

/** Builds and configures the Express application (no DB connection here). */
export function createApp() {
  const app = express();

  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json());

  app.get('/', (req, res) =>
    res.json({ name: 'PharmaTrack API', version: '1.0.0', docs: '/api' })
  );
  app.get('/api/health', (req, res) =>
    res.json({ status: 'ok', time: new Date().toISOString() })
  );

  app.use('/api', buildApiRouter());

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
