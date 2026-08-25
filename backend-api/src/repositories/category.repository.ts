import { BaseRepository } from './base.repository';
import { CategoryModel, ICategoryDocument } from '../models/category.model';

export class CategoryRepository extends BaseRepository<ICategoryDocument> {
  constructor() {
    super(CategoryModel);
  }

  public async findBySlug(slug: string): Promise<ICategoryDocument | null> {
    return this.findOne({ slug });
  }

  public async findByType(type: 'blog' | 'project' | 'service'): Promise<ICategoryDocument[]> {
    return this.findMany({ type });
  }
}

export const categoryRepository = new CategoryRepository();
