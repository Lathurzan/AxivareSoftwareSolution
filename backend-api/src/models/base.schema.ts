import { SchemaDefinition, SchemaOptions } from 'mongoose';

export const baseSchemaFields: SchemaDefinition = {
  createdBy: { type: SchemaDefinition.Types?.ObjectId || String, ref: 'User', default: null },
  updatedBy: { type: SchemaDefinition.Types?.ObjectId || String, ref: 'User', default: null },
  isDeleted: { type: Boolean, default: false, index: true },
  isActive: { type: Boolean, default: true, index: true },
};

export const baseSchemaOptions: SchemaOptions = {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (_doc, ret) => {
      delete ret.__v;
      return ret;
    },
  },
  toObject: { virtuals: true },
};
