import { BaseRepository } from './base.repository';
import { ServiceModel, IServiceDocument } from '../models/service.model';

export class ServiceRepository extends BaseRepository<IServiceDocument> {
  constructor() {
    super(ServiceModel);
  }

  public async findBySlug(slug: string): Promise<IServiceDocument | null> {
    return this.findOne({ slug });
  }
}

export const serviceRepository = new ServiceRepository();
