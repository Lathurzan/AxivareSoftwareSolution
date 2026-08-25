import { contactMessageRepository } from '../repositories/contactMessage.repository';
import { IContactMessageDocument } from '../models/contactMessage.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { emailService } from '../emails/email.service';
import { AppError } from '../utils/appError';

export class ContactMessageService {
  public async submitMessage(data: Partial<IContactMessageDocument>): Promise<IContactMessageDocument> {
    const message = await contactMessageRepository.create(data);
    await emailService.sendContactFormResponse(message.email, message.fullName);
    return message;
  }

  public async getMessages(query: IPaginationQuery): Promise<IPaginatedResult<IContactMessageDocument>> {
    return contactMessageRepository.findPaginated(query, {}, ['fullName', 'email', 'message', 'companyName']);
  }

  public async updateStatus(id: string, status: 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED'): Promise<IContactMessageDocument> {
    const message = await contactMessageRepository.updateById(id, { status });
    if (!message) {
      throw new AppError('Contact message not found', 404);
    }
    return message;
  }
}

export const contactMessageService = new ContactMessageService();
