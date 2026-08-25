import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IContactMessageDocument extends IBaseDocument {
  fullName: string;
  email: string;
  companyName?: string;
  phoneNumber?: string;
  serviceCategory?: string;
  message: string;
  status: 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED';
}

const contactMessageSchema = new Schema<IContactMessageDocument>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, index: true },
    companyName: { type: String },
    phoneNumber: { type: String },
    serviceCategory: { type: String },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['NEW', 'READ', 'REPLIED', 'ARCHIVED'],
      default: 'NEW',
      index: true,
    },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const ContactMessageModel = model<IContactMessageDocument>(
  'ContactMessage',
  contactMessageSchema,
  'contactMessages'
);
