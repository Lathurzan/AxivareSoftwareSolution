import { Schema, model, Types } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { AuditAction } from '../constants';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IAuditLogDocument extends IBaseDocument {
  userId?: Types.ObjectId | string;
  userEmail?: string;
  action: AuditAction;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

const auditLogSchema = new Schema<IAuditLogDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    userEmail: { type: String, index: true },
    action: { type: String, enum: Object.values(AuditAction), required: true, index: true },
    resource: { type: String, required: true, index: true },
    resourceId: { type: String },
    details: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
    userAgent: { type: String },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const AuditLogModel = model<IAuditLogDocument>('AuditLog', auditLogSchema, 'auditLogs');
