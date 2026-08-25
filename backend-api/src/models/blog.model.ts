import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IBlogAuthor {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface IBlogDocument extends IBaseDocument {
  slug: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: IBlogAuthor;
  readTimeMinutes: number;
  published: boolean;
  publishedAt?: Date;
}

const blogSchema = new Schema<IBlogDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true },
    contentMarkdown: { type: String, required: true },
    category: { type: String, required: true, index: true },
    tags: [{ type: String, index: true }],
    coverImage: { type: String, required: true },
    author: {
      name: { type: String, required: true },
      role: { type: String, required: true },
      avatarUrl: { type: String, required: true },
    },
    readTimeMinutes: { type: Number, default: 5 },
    published: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const BlogModel = model<IBlogDocument>('Blog', blogSchema, 'blogs');
