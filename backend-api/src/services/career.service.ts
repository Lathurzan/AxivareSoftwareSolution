import { careerRepository } from '../repositories/career.repository';
import { jobApplicationRepository } from '../repositories/jobApplication.repository';
import { ICareerDocument } from '../models/career.model';
import { IJobApplicationDocument } from '../models/jobApplication.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { emailService } from '../emails/email.service';
import { AppError } from '../utils/appError';
import { auditLogService } from './auditLog.service';
import { AuditAction } from '../constants';

export class CareerService {
  public async getCareers(query: IPaginationQuery): Promise<IPaginatedResult<ICareerDocument>> {
    return careerRepository.findPaginated(query, {}, ['title', 'department', 'location', 'description']);
  }

  public async getCareerBySlug(slug: string): Promise<ICareerDocument> {
    const career = await careerRepository.findBySlug(slug);
    if (!career) {
      throw new AppError('Career posting not found', 404);
    }
    return career;
  }

  public async createCareer(data: Partial<ICareerDocument>, userId?: string): Promise<ICareerDocument> {
    const career = await careerRepository.create({ ...data, createdBy: userId });
    await auditLogService.logAction(AuditAction.CREATE, 'Career', {
      userId,
      resourceId: career._id.toString(),
      details: { title: career.title },
    });
    return career;
  }

  public async updateCareer(id: string, data: Partial<ICareerDocument>, userId?: string): Promise<ICareerDocument> {
    const career = await careerRepository.updateById(id, { ...data, updatedBy: userId });
    if (!career) {
      throw new AppError('Career posting not found', 404);
    }
    await auditLogService.logAction(AuditAction.UPDATE, 'Career', { userId, resourceId: id });
    return career;
  }

  public async deleteCareer(id: string, userId?: string): Promise<void> {
    const deleted = await careerRepository.softDeleteById(id, userId);
    if (!deleted) {
      throw new AppError('Career posting not found', 404);
    }
    await auditLogService.logAction(AuditAction.DELETE, 'Career', { userId, resourceId: id });
  }

  public async submitApplication(data: Partial<IJobApplicationDocument>): Promise<IJobApplicationDocument> {
    const career = await careerRepository.findById(data.careerId as string);
    if (!career) {
      throw new AppError('Job opening not found', 404);
    }
    const application = await jobApplicationRepository.create(data);
    await emailService.sendCareerApplicationConfirmation(application.email, application.fullName, career.title);
    return application;
  }

  public async getApplications(query: IPaginationQuery): Promise<IPaginatedResult<IJobApplicationDocument>> {
    return jobApplicationRepository.findPaginated(query, {}, ['fullName', 'email', 'phone']);
  }
}

export const careerService = new CareerService();
