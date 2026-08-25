import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ISocialLinkDocument extends IBaseDocument {
  platform: string;
  url: string;
  iconName: string;
  order: number;
}

const socialLinkSchema = new Schema<ISocialLinkDocument>(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    iconName: { type: String, required: true },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const SocialLinkModel = model<ISocialLinkDocument>('SocialLink', socialLinkSchema, 'socialLinks');
