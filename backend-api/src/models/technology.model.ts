import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ITechnologyDocument extends IBaseDocument {
  name: string;
  category: string;
  iconName: string;
  description?: string;
  order: number;
}

const technologySchema = new Schema<ITechnologyDocument>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    iconName: { type: String, required: true },
    description: { type: String },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const TechnologyModel = model<ITechnologyDocument>('Technology', technologySchema, 'technologies');
