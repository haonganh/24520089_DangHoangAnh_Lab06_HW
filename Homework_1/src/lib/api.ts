import { z } from 'zod';
import {
  CreatePostInputSchema,
  PostSchema,
  SignedMediaSchema,
  UploadMetadataSchema,
  type CreatePostInput,
  type Post,
  type SignedMedia,
  type UploadMetadata,
} from '../types/post';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';
const PostsResponseSchema = z.object({ posts: z.array(PostSchema) });

const getToken = async (): Promise<string> => {
  return window.localStorage.getItem('firebase-id-token') ?? '';
};

const request = async <T>(path: string, init: RequestInit, schema: z.ZodType<T>): Promise<T> => {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}.`);
  }
  return schema.parse(await response.json());
};

export const fetchPosts = async (): Promise<Post[]> => {
  const result = await request('/api/v2/posts', { method: 'GET' }, PostsResponseSchema);
  return result.posts;
};

export const requestSignedMedia = async (metadata: UploadMetadata): Promise<SignedMedia> => {
  const parsedMetadata = UploadMetadataSchema.parse(metadata);
  const token = await getToken();
  return request(
    '/api/v2/media/sign',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(parsedMetadata),
    },
    SignedMediaSchema,
  );
};

export const createPost = async (input: CreatePostInput): Promise<Post> => {
  const parsedInput = CreatePostInputSchema.parse(input);
  const token = await getToken();
  return request(
    '/api/v2/posts',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(parsedInput),
    },
    PostSchema,
  );
};
