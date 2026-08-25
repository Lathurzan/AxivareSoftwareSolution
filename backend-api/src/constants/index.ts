export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  ADMIN = 'Admin',
  EDITOR = 'Editor',
}

export enum Permission {
  CREATE = 'Create',
  READ = 'Read',
  UPDATE = 'Update',
  DELETE = 'Delete',
  PUBLISH = 'Publish',
  MANAGE_USERS = 'Manage Users',
  MANAGE_SETTINGS = 'Manage Settings',
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.SUPER_ADMIN]: [
    Permission.CREATE,
    Permission.READ,
    Permission.UPDATE,
    Permission.DELETE,
    Permission.PUBLISH,
    Permission.MANAGE_USERS,
    Permission.MANAGE_SETTINGS,
  ],
  [UserRole.ADMIN]: [
    Permission.CREATE,
    Permission.READ,
    Permission.UPDATE,
    Permission.DELETE,
    Permission.PUBLISH,
  ],
  [UserRole.EDITOR]: [
    Permission.CREATE,
    Permission.READ,
    Permission.UPDATE,
  ],
};

export const CLOUDINARY_FOLDERS = [
  'hero',
  'services',
  'projects',
  'team',
  'gallery',
  'blogs',
  'clients',
  'company',
  'case-studies',
] as const;

export type CloudinaryFolder = (typeof CLOUDINARY_FOLDERS)[number];

export enum AuditAction {
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  PUBLISH = 'PUBLISH',
  UNPUBLISH = 'UNPUBLISH',
  SETTINGS_CHANGE = 'SETTINGS_CHANGE',
  ADMIN_ACTIVITY = 'ADMIN_ACTIVITY',
}

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;
