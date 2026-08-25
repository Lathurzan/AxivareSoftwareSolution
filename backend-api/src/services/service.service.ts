import { serviceRepository } from '../repositories/service.repository';
import { IServiceDocument } from '../models/service.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';
import { auditLogService } from './auditLog.service';
import { AuditAction } from '../constants';

export class ServiceService {
  public async getServices(query: IPaginationQuery): Promise<IPaginatedResult<IServiceDocument>> {
    return serviceRepository.findPaginated(query, {}, ['title', 'slug', 'description', 'category']);
  }

  public async getServiceBySlug(slug: string): Promise<IServiceDocument> {
    const service = await serviceRepository.findBySlug(slug);
    if (!service) {
      throw new AppError('Service not found', 404);
    }
    return service;
  }

  public async createService(data: Partial<IServiceDocument>, userId?: string): Promise<IServiceDocument> {
    const existing = await serviceRepository.findBySlug(data.slug!);
    if (existing) {
      throw new AppError('Service with this slug already exists', 400);
    }

    const service = await serviceRepository.create({ ...data, createdBy: userId });

    await auditLogService.logAction(AuditAction.CREATE, 'Service', {
      userId,
      resourceId: service._id.toString(),
      details: { title: service.title, slug: service.slug },
    });

    return service;
  }

  public async updateService(id: string, data: Partial<IServiceDocument>, userId?: string): Promise<IServiceDocument> {
    const service = await serviceRepository.updateById(id, { ...data, updatedBy: userId });
    if (!service) {
      throw new AppError('Service not found', 404);
    }

    await auditLogService.logAction(AuditAction.UPDATE, 'Service', {
      userId,
      resourceId: id,
    });

    return service;
  }

  public async deleteService(id: string, userId?: string): Promise<void> {
    const deleted = await serviceRepository.softDeleteById(id, userId);
    if (!deleted) {
      throw new AppError('Service not found', 404);
    }

    await auditLogService.logAction(AuditAction.DELETE, 'Service', {
      userId,
      resourceId: id,
    });
  }
}

export const serviceService = new ServiceService();
