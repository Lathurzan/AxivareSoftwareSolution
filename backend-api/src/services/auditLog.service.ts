import { auditLogRepository } from '../repositories/auditLog.repository';
import { AuditAction } from '../constants';
import { logger } from '../logs/logger';

export class AuditLogService {
  public async logAction(
    action: AuditAction,
    resource: string,
    params: {
      userId?: string;
      userEmail?: string;
      resourceId?: string;
      details?: Record<string, unknown>;
      ipAddress?: string;
      userAgent?: string;
    }
  ): Promise<void> {
    try {
      await auditLogRepository.create({
        action,
        resource,
        userId: params.userId,
        userEmail: params.userEmail,
        resourceId: params.resourceId,
        details: params.details,
        ipAddress: params.ipAddress,
        userAgent: params.userAgent,
      });
    } catch (error) {
      logger.error({ error, action, resource }, 'Failed to record audit log');
    }
  }
}

export const auditLogService = new AuditLogService();
