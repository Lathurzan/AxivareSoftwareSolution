import { BaseRepository } from './base.repository';
import { SiteSettingsModel, ISiteSettingsDocument } from '../models/siteSettings.model';

export class SiteSettingsRepository extends BaseRepository<ISiteSettingsDocument> {
  constructor() {
    super(SiteSettingsModel);
  }

  public async getSingleSettings(): Promise<ISiteSettingsDocument | null> {
    return this.findOne({});
  }
}

export const siteSettingsRepository = new SiteSettingsRepository();
