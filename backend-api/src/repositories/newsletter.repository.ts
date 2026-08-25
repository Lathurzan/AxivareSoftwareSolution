import { BaseRepository } from './base.repository';
import { NewsletterModel, INewsletterDocument } from '../models/newsletter.model';

export class NewsletterRepository extends BaseRepository<INewsletterDocument> {
  constructor() {
    super(NewsletterModel);
  }

  public async findByEmail(email: string): Promise<INewsletterDocument | null> {
    return this.findOne({ email: email.toLowerCase() });
  }
}

export const newsletterRepository = new NewsletterRepository();
