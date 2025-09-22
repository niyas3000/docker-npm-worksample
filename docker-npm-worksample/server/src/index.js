
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { corsMiddleware } from './cors.js';

dotenv.config();
const app = express();

// Parse JSON and use CORS
app.use(express.json());
app.use(corsMiddleware);

// Health
app.get('/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

// Demo API
app.get('/api/hello', (_req, res) => res.json({ message: 'Hello from ecochmanagerserver!' }));

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`API listening on 0.0.0.0:${port}`);
});
