import { technologyRepository } from '../repositories/technology.repository';
import { ITechnologyDocument } from '../models/technology.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';

export class TechnologyService {
  public async getTechnologies(query: IPaginationQuery): Promise<IPaginatedResult<ITechnologyDocument>> {
    return technologyRepository.findPaginated(query, {}, ['name', 'category', 'description']);
  }

  public async createTechnology(data: Partial<ITechnologyDocument>, userId?: string): Promise<ITechnologyDocument> {
    return technologyRepository.create({ ...data, createdBy: userId });
  }

  public async updateTechnology(id: string, data: Partial<ITechnologyDocument>, userId?: string): Promise<ITechnologyDocument> {
    const item = await technologyRepository.updateById(id, { ...data, updatedBy: userId });
    if (!item) throw new AppError('Technology not found', 404);
    return item;
  }

  public async deleteTechnology(id: string, userId?: string): Promise<void> {
    const deleted = await technologyRepository.softDeleteById(id, userId);
    if (!deleted) throw new AppError('Technology not found', 404);
  }
}

export const technologyService = new TechnologyService();
