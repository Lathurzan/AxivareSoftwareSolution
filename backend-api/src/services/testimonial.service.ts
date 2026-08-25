import { testimonialRepository } from '../repositories/testimonial.repository';
import { ITestimonialDocument } from '../models/testimonial.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';

export class TestimonialService {
  public async getTestimonials(query: IPaginationQuery): Promise<IPaginatedResult<ITestimonialDocument>> {
    return testimonialRepository.findPaginated(query, {}, ['clientName', 'companyName', 'content']);
  }

  public async createTestimonial(data: Partial<ITestimonialDocument>, userId?: string): Promise<ITestimonialDocument> {
    return testimonialRepository.create({ ...data, createdBy: userId });
  }

  public async updateTestimonial(id: string, data: Partial<ITestimonialDocument>, userId?: string): Promise<ITestimonialDocument> {
    const item = await testimonialRepository.updateById(id, { ...data, updatedBy: userId });
    if (!item) throw new AppError('Testimonial not found', 404);
    return item;
  }

  public async deleteTestimonial(id: string, userId?: string): Promise<void> {
    const deleted = await testimonialRepository.softDeleteById(id, userId);
    if (!deleted) throw new AppError('Testimonial not found', 404);
  }
}

export const testimonialService = new TestimonialService();
