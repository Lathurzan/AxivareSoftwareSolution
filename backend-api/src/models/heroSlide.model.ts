import { Schema, model } from 'mongoose';
import { IBaseDocument } from '../interfaces/base.interface';
import { baseSchemaFields, baseSchemaOptions } from './base.schema';

export interface IHeroSlideDocument extends IBaseDocument {
  badgeText?: string;
  heading: string;
  subheading: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  backgroundImageUrl?: string;
  order: number;
}

const heroSlideSchema = new Schema<IHeroSlideDocument>(
  {
    badgeText: { type: String },
    heading: { type: String, required: true },
    subheading: { type: String, required: true },
    primaryCtaText: { type: String },
    primaryCtaLink: { type: String },
    secondaryCtaText: { type: String },
    secondaryCtaLink: { type: String },
    backgroundImageUrl: { type: String },
    order: { type: Number, default: 0 },
    ...baseSchemaFields,
  },
  baseSchemaOptions
);

export const HeroSlideModel = model<IHeroSlideDocument>('HeroSlide', heroSlideSchema, 'heroSlides');
