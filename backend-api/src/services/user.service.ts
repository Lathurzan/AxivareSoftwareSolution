import { userRepository } from '../repositories/user.repository';
import { adminRepository } from '../repositories/admin.repository';
import { hashPassword } from '../utils/password';
import { AppError } from '../utils/appError';
import { UserRole, AuditAction } from '../constants';
import { IPaginationQuery, IPaginatedResult } from '../interfaces/base.interface';
import { IUserDocument } from '../models/user.model';
import { auditLogService } from './auditLog.service';

export class UserService {
  public async getUsers(query: IPaginationQuery): Promise<IPaginatedResult<IUserDocument>> {
    return userRepository.findPaginated(query, {}, ['firstName', 'lastName', 'email']);
  }

  public async getUserById(id: string): Promise<IUserDocument> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }

  public async createUser(
    data: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      role: UserRole;
      phoneNumber?: string;
      avatarUrl?: string;
    },
    creatorId?: string
  ): Promise<IUserDocument> {
    const existing = (await userRepository.findByEmail(data.email)) || (await adminRepository.findByEmail(data.email));
    if (existing) {
      throw new AppError('User with this email already exists', 400);
    }

    const passwordHash = await hashPassword(data.password);
    const user = await userRepository.create({
      ...data,
      passwordHash,
      createdBy: creatorId,
    });

    await auditLogService.logAction(AuditAction.CREATE, 'User', {
      userId: creatorId,
      resourceId: user._id.toString(),
      details: { email: user.email, role: user.role },
    });

    return user;
  }

  public async updateUser(
    id: string,
    data: Partial<IUserDocument>,
    updaterId?: string
  ): Promise<IUserDocument> {
    const user = await userRepository.updateById(id, { ...data, updatedBy: updaterId });
    if (!user) {
      throw new AppError('User not found', 404);
    }

    await auditLogService.logAction(AuditAction.UPDATE, 'User', {
      userId: updaterId,
      resourceId: id,
      details: data,
    });

    return user;
  }

  public async deleteUser(id: string, deleterId?: string): Promise<void> {
    const deleted = await userRepository.softDeleteById(id, deleterId);
    if (!deleted) {
      throw new AppError('User not found', 404);
    }

    await auditLogService.logAction(AuditAction.DELETE, 'User', {
      userId: deleterId,
      resourceId: id,
    });
  }
}

export const userService = new UserService();
