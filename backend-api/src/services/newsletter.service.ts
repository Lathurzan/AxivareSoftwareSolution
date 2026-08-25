import { newsletterRepository } from '../repositories/newsletter.repository';
import { INewsletterDocument } from '../models/newsletter.model';
import { emailService } from '../emails/email.service';
import { AppError } from '../utils/appError';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';

export class NewsletterService {
  public async subscribe(email: string): Promise<INewsletterDocument> {
    const existing = await newsletterRepository.findByEmail(email);
    if (existing) {
      if (existing.isSubscribed) {
        return existing;
      }
      const updated = await newsletterRepository.updateById(existing._id.toString(), {
        isSubscribed: true,
        subscribedAt: new Date(),
        unsubscribedAt: undefined,
      });
      return updated!;
    }

    const doc = await newsletterRepository.create({ email: email.toLowerCase() });
    await emailService.sendNewsletterWelcome(doc.email);
    return doc;
  }

  public async unsubscribe(email: string): Promise<void> {
    const existing = await newsletterRepository.findByEmail(email);
    if (!existing) {
      throw new AppError('Email subscription not found', 404);
    }
    await newsletterRepository.updateById(existing._id.toString(), {
      isSubscribed: false,
      unsubscribedAt: new Date(),
    });
  }

  public async getSubscribers(query: IPaginationQuery): Promise<IPaginatedResult<INewsletterDocument>> {
    return newsletterRepository.findPaginated(query, {}, ['email']);
  }
}

export const newsletterService = new NewsletterService();
