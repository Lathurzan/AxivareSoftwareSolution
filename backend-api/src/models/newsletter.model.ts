import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface INewsletterDocument extends IBaseDocument {
  email: string;
  isSubscribed: boolean;
  subscribedAt: Date;
  unsubscribedAt?: Date;
}

const newsletterSchema = new Schema<INewsletterDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    isSubscribed: { type: Boolean, default: true, index: true },
    subscribedAt: { type: Date, default: Date.now },
    unsubscribedAt: { type: Date },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const NewsletterModel = model<INewsletterDocument>('Newsletter', newsletterSchema, 'newsletter');
