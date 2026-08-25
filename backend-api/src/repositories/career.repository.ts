import { BaseRepository } from './base.repository';
import { CareerModel, ICareerDocument } from '../models/career.model';

export class CareerRepository extends BaseRepository<ICareerDocument> {
  constructor() {
    super(CareerModel);
  }

  public async findBySlug(slug: string): Promise<ICareerDocument | null> {
    return this.findOne({ slug });
  }

  public async findActive(): Promise<ICareerDocument[]> {
    return this.findMany({ active: true });
  }
}

export const careerRepository = new CareerRepository();
