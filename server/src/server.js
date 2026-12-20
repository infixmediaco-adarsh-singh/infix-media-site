import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import sanitize from 'mongo-sanitize';
import mongoose from 'mongoose';
import { config } from './config/env.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { seedAdmin } from './seed.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(cookieParser());

// strip $ / . keys from body, query, params
app.use((req, _res, next) => {
  if (req.body) req.body = sanitize(req.body);
  if (req.params) sanitize(req.params);
  if (req.query) sanitize(req.query);
  next();
});

// allow ONLY the frontend origin
const allowedOrigins = [
  config.clientUrl,
  ...config.clientUrls,
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:4173',
].filter(Boolean);
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);

app.get('/health', (_req, res) => res.json({ ok: true, service: 'infix-media-api' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  await mongoose.connect(config.mongoUri);
  console.log('[db] connected:', mongoose.connection.host);
  await seedAdmin();

  app.listen(PORT, () => {
    console.log(`[api] Infix Media API listening on :${PORT} (${config.env})`);
  });
}

start().catch((err) => {
  console.error('[db] connection failed:', err.message);
  process.exit(1);
});

export default app;
