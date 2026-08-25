import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { UserRole } from '../constants';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IAdminDocument extends IBaseDocument {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  avatarUrl?: string;
  refreshToken?: string;
  lastLoginAt?: Date;
}

const adminSchema = new Schema<IAdminDocument>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.ADMIN },
    avatarUrl: { type: String },
    refreshToken: { type: String },
    lastLoginAt: { type: Date },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const AdminModel = model<IAdminDocument>('Admin', adminSchema, 'admins');
