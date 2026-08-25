import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ICareerDocument extends IBaseDocument {
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT';
  experienceLevel: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  active: boolean;
}

const careerSchema = new Schema<ICareerDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, index: true },
    location: { type: String, required: true },
    employmentType: { type: String, enum: ['FULL_TIME', 'PART_TIME', 'CONTRACT'], required: true },
    experienceLevel: { type: String, required: true },
    description: { type: String, required: true },
    responsibilities: [{ type: String }],
    requirements: [{ type: String }],
    benefits: [{ type: String }],
    active: { type: Boolean, default: true, index: true },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const CareerModel = model<ICareerDocument>('Career', careerSchema, 'careers');
