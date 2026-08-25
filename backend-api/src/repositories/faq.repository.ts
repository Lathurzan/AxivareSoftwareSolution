import { BaseRepository } from './base.repository';
import { FaqModel, IFaqDocument } from '../models/faq.model';

export class FaqRepository extends BaseRepository<IFaqDocument> {
  constructor() {
    super(FaqModel);
  }
}

export const faqRepository = new FaqRepository();
