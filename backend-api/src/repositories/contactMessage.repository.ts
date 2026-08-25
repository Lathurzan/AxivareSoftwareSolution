import { BaseRepository } from './base.repository';
import { ContactMessageModel, IContactMessageDocument } from '../models/contactMessage.model';

export class ContactMessageRepository extends BaseRepository<IContactMessageDocument> {
  constructor() {
    super(ContactMessageModel);
  }
}

export const contactMessageRepository = new ContactMessageRepository();
