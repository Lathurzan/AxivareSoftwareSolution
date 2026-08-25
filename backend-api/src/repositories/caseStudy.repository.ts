import { BaseRepository } from './base.repository';
import { CaseStudyModel, ICaseStudyDocument } from '../models/caseStudy.model';

export class CaseStudyRepository extends BaseRepository<ICaseStudyDocument> {
  constructor() {
    super(CaseStudyModel);
  }

  public async findBySlug(slug: string): Promise<ICaseStudyDocument | null> {
    return this.findOne({ slug });
  }
}

export const caseStudyRepository = new CaseStudyRepository();
