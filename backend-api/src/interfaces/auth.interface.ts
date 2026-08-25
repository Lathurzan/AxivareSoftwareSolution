import { UserRole, Permission } from '../constants';

export interface IJwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  tokenType: 'access' | 'refresh';
}

export interface IAuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: Permission[];
}

export interface ITokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface ILoginResponse {
  user: IAuthUser;
  tokens: ITokenPair;
}
