import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import accommodationRoutes from './routes/accommodationRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

// --- Global middleware ---------------------------------------------------
const allowedOrigins = (process.env.CLIENT_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // Allow tools with no origin (e.g. Postman) and any configured frontend.
      // When CLIENT_ORIGINS is unset we allow all origins (handy for a demo API).
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      return cb(new Error('Not allowed by CORS'));
    },
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Lightweight routes that must respond even if the database is unreachable.
app.get('/', (req, res) => res.json({ message: 'Airbnb clone API is running' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Serve uploaded images statically (local development).
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Open (or reuse) the database connection before handling data requests.
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// --- Data routes ---------------------------------------------------------
app.use('/api/users', userRoutes);
app.use('/api/accommodations', accommodationRoutes);
app.use('/api/reservations', reservationRoutes);

// --- Error handling ------------------------------------------------------
app.use(notFound);
app.use(errorHandler);

export default app;
