import { adminRepository } from '../repositories/admin.repository';
import { userRepository } from '../repositories/user.repository';
import { comparePassword, hashPassword } from '../utils/password';
import { generateTokens, verifyRefreshToken } from '../utils/jwt';
import { AppError } from '../utils/appError';
import { IAuthUser, ITokenPair } from '../interfaces/auth.interface';
import { UserRole, ROLE_PERMISSIONS, AuditAction } from '../constants';
import { auditLogService } from './auditLog.service';
import { emailService } from '../emails/email.service';

export class AuthService {
  public async login(
    email: string,
    password: string,
    ipAddress?: string,
    userAgent?: string
  ): Promise<{ user: IAuthUser; tokens: ITokenPair }> {
    let account: any = await adminRepository.findByEmail(email);
    let isUserDoc = false;

    if (!account) {
      account = await userRepository.findByEmail(email);
      isUserDoc = true;
    }

    if (!account || !account.isActive || account.isDeleted) {
      throw new AppError('Invalid credentials or account disabled', 401);
    }

    const isMatch = await comparePassword(password, account.passwordHash);
    if (!isMatch) {
      throw new AppError('Invalid credentials', 401);
    }

    const role: UserRole = account.role || UserRole.ADMIN;
    const tokens = generateTokens(account._id.toString(), account.email, role);

    if (isUserDoc) {
      await userRepository.updateRefreshToken(account._id.toString(), tokens.refreshToken);
    } else {
      await adminRepository.updateRefreshToken(account._id.toString(), tokens.refreshToken);
    }

    const authUser: IAuthUser = {
      id: account._id.toString(),
      email: account.email,
      firstName: account.firstName,
      lastName: account.lastName,
      role,
      permissions: ROLE_PERMISSIONS[role] || [],
    };

    await auditLogService.logAction(AuditAction.LOGIN, 'Auth', {
      userId: account._id.toString(),
      userEmail: account.email,
      ipAddress,
      userAgent,
    });

    return { user: authUser, tokens };
  }

  public async refreshTokens(token: string): Promise<ITokenPair> {
    if (!token) {
      throw new AppError('Refresh token is required', 401);
    }

    let payload;
    try {
      payload = verifyRefreshToken(token);
    } catch {
      throw new AppError('Invalid or expired refresh token', 401);
    }

    let account: any = await adminRepository.findById(payload.userId);
    let isUserDoc = false;

    if (!account) {
      account = await userRepository.findById(payload.userId);
      isUserDoc = true;
    }

    if (!account || account.refreshToken !== token || !account.isActive || account.isDeleted) {
      throw new AppError('Invalid refresh token session', 401);
    }

    const newTokens = generateTokens(account._id.toString(), account.email, account.role);

    if (isUserDoc) {
      await userRepository.updateRefreshToken(account._id.toString(), newTokens.refreshToken);
    } else {
      await adminRepository.updateRefreshToken(account._id.toString(), newTokens.refreshToken);
    }

    return newTokens;
  }

  public async logout(userId: string, ipAddress?: string, userAgent?: string): Promise<void> {
    let updated = await adminRepository.updateRefreshToken(userId, null);
    if (!updated) {
      await userRepository.updateRefreshToken(userId, null);
    }

    await auditLogService.logAction(AuditAction.LOGOUT, 'Auth', {
      userId,
      ipAddress,
      userAgent,
    });
  }

  public async getCurrentSession(userId: string): Promise<IAuthUser> {
    let account: any = await adminRepository.findById(userId);
    if (!account) {
      account = await userRepository.findById(userId);
    }

    if (!account || !account.isActive || account.isDeleted) {
      throw new AppError('User session expired or user not found', 404);
    }

    const role: UserRole = account.role || UserRole.EDITOR;

    return {
      id: account._id.toString(),
      email: account.email,
      firstName: account.firstName,
      lastName: account.lastName,
      role,
      permissions: ROLE_PERMISSIONS[role] || [],
    };
  }

  public async registerAdmin(
    data: { firstName: string; lastName: string; email: string; password: string; role?: UserRole },
    creatorUserId?: string
  ): Promise<IAuthUser> {
    const existing = await adminRepository.findByEmail(data.email);
    if (existing) {
      throw new AppError('Admin with this email already exists', 400);
    }

    const passwordHash = await hashPassword(data.password);
    const newAdmin = await adminRepository.create({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email.toLowerCase(),
      passwordHash,
      role: data.role || UserRole.ADMIN,
      createdBy: creatorUserId,
    });

    await emailService.sendWelcomeEmail(newAdmin.email, `${newAdmin.firstName} ${newAdmin.lastName}`);

    const role: UserRole = newAdmin.role;

    return {
      id: newAdmin._id.toString(),
      email: newAdmin.email,
      firstName: newAdmin.firstName,
      lastName: newAdmin.lastName,
      role,
      permissions: ROLE_PERMISSIONS[role] || [],
    };
  }
}

export const authService = new AuthService();
