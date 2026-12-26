import { Router, type Request, type Response } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import { z } from 'zod';
import { verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();
const MediaSignBodySchema = z.object({
  type: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  size: z.number().int().positive().max(5 * 1024 * 1024),
});

router.post('/sign', verifyFirebaseToken, (req: Request, res: Response) => {
  const parsed = MediaSignBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Only JPG, PNG, or WebP images up to 5 MB are accepted.' });
    return;
  }
  const secret = process.env.CLOUDINARY_API_SECRET;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!secret || !apiKey || !cloudName) {
    res.status(500).json({ error: 'Media signing is not configured.' });
    return;
  }
  const timestamp = Math.round(Date.now() / 1000);
  const folder = 'evidence-feed';
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, secret);
  res.json({ signature, timestamp, folder, apiKey, cloudName, ttl: 3600 });
});

export default router;
