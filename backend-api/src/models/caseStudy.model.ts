import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ICaseStudyDocument extends IBaseDocument {
  slug: string;
  title: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  coverImage: string;
  featured: boolean;
}

const caseStudySchema = new Schema<ICaseStudyDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    client: { type: String, required: true },
    summary: { type: String, required: true },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    results: [{ type: String }],
    coverImage: { type: String, required: true },
    featured: { type: Boolean, default: false, index: true },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const CaseStudyModel = model<ICaseStudyDocument>('CaseStudy', caseStudySchema, 'caseStudies');
