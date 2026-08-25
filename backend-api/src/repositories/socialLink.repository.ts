import { BaseRepository } from './base.repository';
import { SocialLinkModel, ISocialLinkDocument } from '../models/socialLink.model';

export class SocialLinkRepository extends BaseRepository<ISocialLinkDocument> {
  constructor() {
    super(SocialLinkModel);
  }
}

export const socialLinkRepository = new SocialLinkRepository();
