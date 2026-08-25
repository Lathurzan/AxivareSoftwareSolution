import { BaseRepository } from './base.repository';
import { BlogModel, IBlogDocument } from '../models/blog.model';

export class BlogRepository extends BaseRepository<IBlogDocument> {
  constructor() {
    super(BlogModel);
  }

  public async findBySlug(slug: string): Promise<IBlogDocument | null> {
    return this.findOne({ slug });
  }

  public async findPublished(): Promise<IBlogDocument[]> {
    return this.findMany({ published: true });
  }
}

export const blogRepository = new BlogRepository();
