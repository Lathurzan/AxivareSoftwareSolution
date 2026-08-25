import { BaseRepository } from './base.repository';
import { TestimonialModel, ITestimonialDocument } from '../models/testimonial.model';

export class TestimonialRepository extends BaseRepository<ITestimonialDocument> {
  constructor() {
    super(TestimonialModel);
  }

  public async findFeatured(): Promise<ITestimonialDocument[]> {
    return this.findMany({ featured: true });
  }
}

export const testimonialRepository = new TestimonialRepository();
