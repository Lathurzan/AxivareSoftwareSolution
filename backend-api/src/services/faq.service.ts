import { faqRepository } from '../repositories/faq.repository';
import { IFaqDocument } from '../models/faq.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';

export class FaqService {
  public async getFaqs(query: IPaginationQuery): Promise<IPaginatedResult<IFaqDocument>> {
    return faqRepository.findPaginated(query, {}, ['question', 'answer', 'category']);
  }

  public async createFaq(data: Partial<IFaqDocument>, userId?: string): Promise<IFaqDocument> {
    return faqRepository.create({ ...data, createdBy: userId });
  }

  public async updateFaq(id: string, data: Partial<IFaqDocument>, userId?: string): Promise<IFaqDocument> {
    const item = await faqRepository.updateById(id, { ...data, updatedBy: userId });
    if (!item) throw new AppError('FAQ not found', 404);
    return item;
  }

  public async deleteFaq(id: string, userId?: string): Promise<void> {
    const deleted = await faqRepository.softDeleteById(id, userId);
    if (!deleted) throw new AppError('FAQ not found', 404);
  }
}

export const faqService = new FaqService();
