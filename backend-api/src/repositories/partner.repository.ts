import { BaseRepository } from './base.repository';
import { PartnerModel, IPartnerDocument } from '../models/partner.model';

export class PartnerRepository extends BaseRepository<IPartnerDocument> {
  constructor() {
    super(PartnerModel);
  }
}

export const partnerRepository = new PartnerRepository();
