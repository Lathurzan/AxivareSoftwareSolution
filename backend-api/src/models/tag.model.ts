import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ITagDocument extends IBaseDocument {
  name: string;
  slug: string;
}

const tagSchema = new Schema<ITagDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const TagModel = model<ITagDocument>('Tag', tagSchema, 'tags');
