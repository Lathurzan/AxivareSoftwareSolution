import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface ITeamMemberDocument extends IBaseDocument {
  name: string;
  role: string;
  department: string;
  avatarUrl: string;
  bio: string;
  socialLinks?: Record<string, string>;
  order: number;
}

const teamMemberSchema = new Schema<ITeamMemberDocument>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    department: { type: String, required: true, index: true },
    avatarUrl: { type: String, required: true },
    bio: { type: String, required: true },
    socialLinks: { type: Map, of: String },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const TeamMemberModel = model<ITeamMemberDocument>('TeamMember', teamMemberSchema, 'teamMembers');
