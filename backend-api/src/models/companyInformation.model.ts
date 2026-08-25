import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ICompanyInformationDocument extends IBaseDocument {
  companyName: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  workingHours: string;
  googleMapsEmbedUrl?: string;
  logoUrl?: string;
  faviconUrl?: string;
}

const companyInformationSchema = new Schema<ICompanyInformationDocument>(
  {
    companyName: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    postalCode: { type: String, required: true },
    workingHours: { type: String, required: true },
    googleMapsEmbedUrl: { type: String },
    logoUrl: { type: String },
    faviconUrl: { type: String },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const CompanyInformationModel = model<ICompanyInformationDocument>(
  'CompanyInformation',
  companyInformationSchema,
  'companyInformation'
);
