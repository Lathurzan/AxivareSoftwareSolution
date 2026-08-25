import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ISiteSettingsDocument extends IBaseDocument {
  siteTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  maintenanceMode: boolean;
  allowUserRegistrations: boolean;
  contactNotificationEmail: string;
  customHeaderScripts?: string;
  customFooterScripts?: string;
}

const siteSettingsSchema = new Schema<ISiteSettingsDocument>(
  {
    siteTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    metaKeywords: [{ type: String }],
    maintenanceMode: { type: Boolean, default: false },
    allowUserRegistrations: { type: Boolean, default: false },
    contactNotificationEmail: { type: String, required: true },
    customHeaderScripts: { type: String },
    customFooterScripts: { type: String },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const SiteSettingsModel = model<ISiteSettingsDocument>(
  'SiteSettings',
  siteSettingsSchema,
  'siteSettings'
);
