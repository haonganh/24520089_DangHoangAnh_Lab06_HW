import { model, Schema, type InferSchemaType } from 'mongoose';

const PostSchema = new Schema(
  {
    username: { type: String, required: true, trim: true, maxlength: 80 },
    caption: { type: String, required: true, trim: true, maxlength: 500 },
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image/jpeg', 'image/png', 'image/webp'], required: true },
    verifiedCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

PostSchema.index({ createdAt: -1 });

export type PostDocument = InferSchemaType<typeof PostSchema>;
export const Post = model('Post', PostSchema);
