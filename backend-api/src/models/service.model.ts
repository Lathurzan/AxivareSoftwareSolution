import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IServiceFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface IServiceDocument extends IBaseDocument {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  iconName: string;
  features: IServiceFeature[];
  benefits: string[];
  deliverables: string[];
  order: number;
}

const serviceSchema = new Schema<IServiceDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    iconName: { type: String, required: true },
    features: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        iconName: { type: String, required: true },
      },
    ],
    benefits: [{ type: String }],
    deliverables: [{ type: String }],
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const ServiceModel = model<IServiceDocument>('Service', serviceSchema, 'services');
