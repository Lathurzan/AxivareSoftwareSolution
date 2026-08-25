import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IPartnerDocument extends IBaseDocument {
  name: string;
  logoUrl: string;
  websiteUrl?: string;
  partnerType?: string;
  order: number;
}

const partnerSchema = new Schema<IPartnerDocument>(
  {
    name: { type: String, required: true, trim: true },
    logoUrl: { type: String, required: true },
    websiteUrl: { type: String },
    partnerType: { type: String },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const PartnerModel = model<IPartnerDocument>('Partner', partnerSchema, 'partners');
