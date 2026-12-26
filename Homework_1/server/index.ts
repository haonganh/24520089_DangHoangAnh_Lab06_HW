import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cloudinarySignRouter from './routes/cloudinarySign.js';
import mediaRouter from './routes/media.js';
import postsRouter from './routes/posts.js';

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json({ limit: '1mb' }));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/v2/posts', postsRouter);
app.use('/api/v2/media', mediaRouter);
app.use(cloudinarySignRouter);

const start = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error('MONGODB_URI is required.');
  await mongoose.connect(mongoUri);
  app.listen(port);
};

void start();
