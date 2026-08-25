import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IProjectMetric {
  label: string;
  value: string;
}

export interface IProjectDocument extends IBaseDocument {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  client: string;
  category: string;
  coverImage: string;
  galleryImages: string[];
  technologies: string[];
  metrics: IProjectMetric[];
  featured: boolean;
  contentMarkdown: string;
  completedAt?: Date;
}

const projectSchema = new Schema<IProjectDocument>(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    client: { type: String, required: true },
    category: { type: String, required: true, index: true },
    coverImage: { type: String, required: true },
    galleryImages: [{ type: String }],
    technologies: [{ type: String }],
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    featured: { type: Boolean, default: false, index: true },
    contentMarkdown: { type: String, required: true },
    completedAt: { type: Date },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const ProjectModel = model<IProjectDocument>('Project', projectSchema, 'projects');
