import { BaseRepository } from './base.repository';
import { TagModel, ITagDocument } from '../models/tag.model';

export class TagRepository extends BaseRepository<ITagDocument> {
  constructor() {
    super(TagModel);
  }

  public async findBySlug(slug: string): Promise<ITagDocument | null> {
    return this.findOne({ slug });
  }
}

export const tagRepository = new TagRepository();
