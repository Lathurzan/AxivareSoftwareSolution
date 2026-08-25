import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ICategoryDocument extends IBaseDocument {
  name: string;
  slug: string;
  description?: string;
  type: 'blog' | 'project' | 'service';
}

const categorySchema = new Schema<ICategoryDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    description: { type: String },
    type: { type: String, enum: ['blog', 'project', 'service'], required: true, index: true },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const CategoryModel = model<ICategoryDocument>('Category', categorySchema, 'categories');
