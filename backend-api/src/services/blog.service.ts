import { blogRepository } from '../repositories/blog.repository';
import { IBlogDocument } from '../models/blog.model';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { AppError } from '../utils/appError';
import { auditLogService } from './auditLog.service';
import { AuditAction } from '../constants';

export class BlogService {
  public async getBlogs(query: IPaginationQuery): Promise<IPaginatedResult<IBlogDocument>> {
    return blogRepository.findPaginated(query, {}, ['title', 'slug', 'excerpt', 'category']);
  }

  public async getBlogBySlug(slug: string): Promise<IBlogDocument> {
    const blog = await blogRepository.findBySlug(slug);
    if (!blog) {
      throw new AppError('Blog not found', 404);
    }
    return blog;
  }

  public async createBlog(data: Partial<IBlogDocument>, userId?: string): Promise<IBlogDocument> {
    const existing = await blogRepository.findBySlug(data.slug!);
    if (existing) {
      throw new AppError('Blog with this slug already exists', 400);
    }

    const blog = await blogRepository.create({
      ...data,
      publishedAt: data.published ? new Date() : undefined,
      createdBy: userId,
    });

    await auditLogService.logAction(AuditAction.CREATE, 'Blog', {
      userId,
      resourceId: blog._id.toString(),
      details: { title: blog.title },
    });

    return blog;
  }

  public async updateBlog(id: string, data: Partial<IBlogDocument>, userId?: string): Promise<IBlogDocument> {
    if (data.published) {
      data.publishedAt = new Date();
    }
    const blog = await blogRepository.updateById(id, { ...data, updatedBy: userId });
    if (!blog) {
      throw new AppError('Blog not found', 404);
    }

    await auditLogService.logAction(data.published ? AuditAction.PUBLISH : AuditAction.UPDATE, 'Blog', {
      userId,
      resourceId: id,
    });

    return blog;
  }

  public async deleteBlog(id: string, userId?: string): Promise<void> {
    const deleted = await blogRepository.softDeleteById(id, userId);
    if (!deleted) {
      throw new AppError('Blog not found', 404);
    }

    await auditLogService.logAction(AuditAction.DELETE, 'Blog', {
      userId,
      resourceId: id,
    });
  }
}

export const blogService = new BlogService();
