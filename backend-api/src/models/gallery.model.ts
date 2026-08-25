import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IGalleryItemDocument extends IBaseDocument {
  title: string;
  category: string;
  imageUrl: string;
  publicId?: string;
  caption?: string;
}

const gallerySchema = new Schema<IGalleryItemDocument>(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    imageUrl: { type: String, required: true },
    publicId: { type: String },
    caption: { type: String },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const GalleryModel = model<IGalleryItemDocument>('Gallery', gallerySchema, 'gallery');
