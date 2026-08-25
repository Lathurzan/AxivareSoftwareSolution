import { Request, Response, NextFunction } from 'express';
import { UserRole, Permission } from '../constants';
import { AppError } from '../utils/appError';

export function authorizeRoles(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError('Unauthorized access', 401));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
  };
}

export function authorizePermissions(...permissions: Permission[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError('Unauthorized access', 401));
    }

    const userPermissions = req.user.permissions || [];
    const hasAllPermissions = permissions.every((p) => userPermissions.includes(p));

    if (!hasAllPermissions) {
      return next(new AppError('Required permissions missing', 403));
    }

    next();
  };
}
