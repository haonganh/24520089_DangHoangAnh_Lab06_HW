import { Router, type Request, type Response } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import { verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();

router.post('/sign-cloudinary', verifyFirebaseToken, (_req: Request, res: Response) => {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const folder = 'evidence-feed';
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!secret) {
    res.status(500).json({ error: 'Media signing is not configured.' });
    return;
  }
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, secret);
  res.json({ signature, timestamp, folder, apiKey: process.env.CLOUDINARY_API_KEY, cloudName: process.env.CLOUDINARY_CLOUD_NAME, ttl: 3600 });
});

export default router;
