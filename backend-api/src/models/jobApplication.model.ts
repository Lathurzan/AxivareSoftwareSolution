import { Schema, model, Types } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IJobApplicationDocument extends IBaseDocument {
  careerId: Types.ObjectId | string;
  fullName: string;
  email: string;
  phone: string;
  resumeUrl: string;
  coverLetter?: string;
  portfolioUrl?: string;
  status: 'PENDING' | 'REVIEWED' | 'SHORTLISTED' | 'REJECTED';
}

const jobApplicationSchema = new Schema<IJobApplicationDocument>(
  {
    careerId: { type: Schema.Types.ObjectId, ref: 'Career', required: true, index: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, index: true },
    phone: { type: String, required: true },
    resumeUrl: { type: String, required: true },
    coverLetter: { type: String },
    portfolioUrl: { type: String },
    status: {
      type: String,
      enum: ['PENDING', 'REVIEWED', 'SHORTLISTED', 'REJECTED'],
      default: 'PENDING',
      index: true,
    },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const JobApplicationModel = model<IJobApplicationDocument>(
  'JobApplication',
  jobApplicationSchema,
  'jobApplications'
);
