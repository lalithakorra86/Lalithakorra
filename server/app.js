import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import skillRoutes from './routes/skills.js';
import portfolioRoutes from './routes/portfolio.js';
import profileRoutes from './routes/profile.js';
import contactRoutes from './routes/contact.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false });
const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false });

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/contact', contactLimiter, contactRoutes);

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'Portfolio Builder API is running' });
});

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'Portfolio Builder API is healthy' });
});

app.use(notFound);
app.use(errorHandler);

export default app;
