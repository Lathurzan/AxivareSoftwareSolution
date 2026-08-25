import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ITestimonialDocument extends IBaseDocument {
  clientName: string;
  clientRole: string;
  companyName: string;
  avatarUrl?: string;
  content: string;
  rating: number;
  featured: boolean;
}

const testimonialSchema = new Schema<ITestimonialDocument>(
  {
    clientName: { type: String, required: true, trim: true },
    clientRole: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    avatarUrl: { type: String },
    content: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    featured: { type: Boolean, default: false, index: true },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const TestimonialModel = model<ITestimonialDocument>('Testimonial', testimonialSchema, 'testimonials');
