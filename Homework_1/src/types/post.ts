import { z } from 'zod';

export const PostSchema = z.object({
  _id: z.string().min(1),
  username: z.string().min(1).max(80),
  caption: z.string().min(1).max(500),
  mediaUrl: z.string().url(),
  mediaType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  createdAt: z.string().datetime({ offset: true }),
  verifiedCount: z.number().int().nonnegative().default(0),
});

export const StorySchema = z.object({
  _id: z.string().min(1),
  title: z.string().min(1).max(80),
  summary: z.string().min(1).max(180),
  accent: z.enum(['cyan', 'green', 'amber']),
  imageUrl: z.string().url(),
});

export const CreatePostInputSchema = z.object({
  caption: z.string().trim().min(1, 'Write a short caption.').max(500),
  mediaUrl: z.string().url(),
  mediaType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
});

export const UploadMetadataSchema = z.object({
  type: z.enum(['image/jpeg', 'image/png', 'image/webp']),
  size: z.number().int().positive().max(5 * 1024 * 1024),
});

export const SignedMediaSchema = z.object({
  signature: z.string().min(1),
  timestamp: z.number().int().positive(),
  folder: z.string().min(1),
  apiKey: z.string().min(1),
  cloudName: z.string().min(1),
  ttl: z.number().int().positive().max(3600),
});

export const RealtimePostEventSchema = z.object({
  event: z.literal('post.created'),
  post: PostSchema,
});

export type Post = z.infer<typeof PostSchema>;
export type Story = z.infer<typeof StorySchema>;
export type CreatePostInput = z.infer<typeof CreatePostInputSchema>;
export type UploadMetadata = z.infer<typeof UploadMetadataSchema>;
export type SignedMedia = z.infer<typeof SignedMediaSchema>;
export type RealtimePostEvent = z.infer<typeof RealtimePostEventSchema>;
