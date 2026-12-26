import { Router, type Request, type Response } from 'express';
import { z } from 'zod';
import { Post } from '../models/Post.js';
import { verifyFirebaseToken } from '../middleware/auth.js';

const router = Router();
const CreatePostBodySchema = z.object({
  caption: z.string().trim().min(1).max(500),
  mediaUrl: z.string().url(),
  mediaType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
});

router.get('/', async (_req: Request, res: Response) => {
  const posts = await Post.find().sort({ createdAt: -1 }).limit(50).lean();
  res.json({ posts });
});

router.post('/', verifyFirebaseToken, async (req: Request, res: Response) => {
  const parsed = CreatePostBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid post payload', details: parsed.error.flatten() });
    return;
  }
  const username = 'Community contributor';
  const post = await Post.create({ ...parsed.data, username });
  res.status(201).json({
    _id: post._id.toString(),
    username: post.username,
    caption: post.caption,
    mediaUrl: post.mediaUrl,
    mediaType: post.mediaType,
    createdAt: post.createdAt.toISOString(),
    verifiedCount: post.verifiedCount,
  });
});

export default router;
