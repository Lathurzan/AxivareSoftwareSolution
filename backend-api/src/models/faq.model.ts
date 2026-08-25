import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IFaqDocument extends IBaseDocument {
  question: string;
  answer: string;
  category: string;
  order: number;
}

const faqSchema = new Schema<IFaqDocument>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    category: { type: String, required: true, index: true },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const FaqModel = model<IFaqDocument>('Faq', faqSchema, 'faqs');
