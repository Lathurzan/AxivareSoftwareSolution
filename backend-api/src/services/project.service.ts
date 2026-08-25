import { projectRepository } from '../repositories/project.repository';
import { IProjectDocument } from '../models/project.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';
import { auditLogService } from './auditLog.service';
import { AuditAction } from '../constants';

export class ProjectService {
  public async getProjects(query: IPaginationQuery): Promise<IPaginatedResult<IProjectDocument>> {
    return projectRepository.findPaginated(query, {}, ['title', 'subtitle', 'client', 'category']);
  }

  public async getProjectBySlug(slug: string): Promise<IProjectDocument> {
    const project = await projectRepository.findBySlug(slug);
    if (!project) {
      throw new AppError('Project not found', 404);
    }
    return project;
  }

  public async createProject(data: Partial<IProjectDocument>, userId?: string): Promise<IProjectDocument> {
    const existing = await projectRepository.findBySlug(data.slug!);
    if (existing) {
      throw new AppError('Project with this slug already exists', 400);
    }

    const project = await projectRepository.create({ ...data, createdBy: userId });

    await auditLogService.logAction(AuditAction.CREATE, 'Project', {
      userId,
      resourceId: project._id.toString(),
      details: { title: project.title },
    });

    return project;
  }

  public async updateProject(id: string, data: Partial<IProjectDocument>, userId?: string): Promise<IProjectDocument> {
    const project = await projectRepository.updateById(id, { ...data, updatedBy: userId });
    if (!project) {
      throw new AppError('Project not found', 404);
    }

    await auditLogService.logAction(AuditAction.UPDATE, 'Project', {
      userId,
      resourceId: id,
    });

    return project;
  }

  public async deleteProject(id: string, userId?: string): Promise<void> {
    const deleted = await projectRepository.softDeleteById(id, userId);
    if (!deleted) {
      throw new AppError('Project not found', 404);
    }

    await auditLogService.logAction(AuditAction.DELETE, 'Project', {
      userId,
      resourceId: id,
    });
  }
}

export const projectService = new ProjectService();
