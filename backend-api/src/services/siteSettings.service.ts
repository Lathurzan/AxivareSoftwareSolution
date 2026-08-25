import { siteSettingsRepository } from '../repositories/siteSettings.repository';
import { companyInformationRepository } from '../repositories/companyInformation.repository';
import { ISiteSettingsDocument } from '../models/siteSettings.model';
import { ICompanyInformationDocument } from '../models/companyInformation.model';
import { auditLogService } from './auditLog.service';
import { AuditAction } from '../constants';

export class SiteSettingsService {
  public async getSettings(): Promise<ISiteSettingsDocument | null> {
    return siteSettingsRepository.getSingleSettings();
  }

  public async updateSettings(data: Partial<ISiteSettingsDocument>, userId?: string): Promise<ISiteSettingsDocument> {
    let settings = await siteSettingsRepository.getSingleSettings();
    if (!settings) {
      settings = await siteSettingsRepository.create({
        siteTitle: data.siteTitle || 'Axivare Software Solutions',
        metaDescription: data.metaDescription || 'Enterprise Software Engineering',
        contactNotificationEmail: data.contactNotificationEmail || 'contact@axivare.com',
        ...data,
      });
    } else {
      settings = (await siteSettingsRepository.updateById(settings._id.toString(), {
        ...data,
        updatedBy: userId,
      }))!;
    }

    await auditLogService.logAction(AuditAction.SETTINGS_CHANGE, 'SiteSettings', {
      userId,
      details: data,
    });

    return settings;
  }

  public async getCompanyInfo(): Promise<ICompanyInformationDocument | null> {
    return companyInformationRepository.getSingleInfo();
  }

  public async updateCompanyInfo(
    data: Partial<ICompanyInformationDocument>,
    userId?: string
  ): Promise<ICompanyInformationDocument> {
    let info = await companyInformationRepository.getSingleInfo();
    if (!info) {
      info = await companyInformationRepository.create({
        companyName: data.companyName || 'Axivare Software Solutions',
        tagline: data.tagline || 'Engineering Digital Innovation',
        description: data.description || 'Enterprise Technology Solutions Provider',
        email: data.email || 'info@axivare.com',
        phone: data.phone || '+1 (555) 000-0000',
        address: data.address || 'Tech Plaza 100',
        city: data.city || 'Tech City',
        country: data.country || 'USA',
        postalCode: data.postalCode || '10001',
        workingHours: data.workingHours || 'Mon - Fri: 9:00 AM - 6:00 PM',
        ...data,
      });
    } else {
      info = (await companyInformationRepository.updateById(info._id.toString(), {
        ...data,
        updatedBy: userId,
      }))!;
    }

    await auditLogService.logAction(AuditAction.SETTINGS_CHANGE, 'CompanyInformation', {
      userId,
      details: data,
    });

    return info;
  }
}

export const siteSettingsService = new SiteSettingsService();
