import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IClientDocument extends IBaseDocument {
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  industry?: string;
  order: number;
}

const clientSchema = new Schema<IClientDocument>(
  {
    name: { type: String, required: true, trim: true },
    logoUrl: { type: String, required: true },
    websiteUrl: { type: String },
    industry: { type: String },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const ClientModel = model<IClientDocument>('Client', clientSchema, 'clients');
