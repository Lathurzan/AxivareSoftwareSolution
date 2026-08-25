import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { Response } from 'express';
import { env } from '../config/env.config';
import { IJwtPayload, ITokenPair } from '../interfaces/auth.interface';
import { UserRole } from '../constants';

export function generateTokens(userId: string, email: string, role: UserRole): ITokenPair {
  const accessPayload: IJwtPayload = { userId, email, role, tokenType: 'access' };
  const refreshPayload: IJwtPayload = { userId, email, role, tokenType: 'refresh' };

  const accessTokenOptions: SignOptions = {
    expiresIn: env.ACCESS_TOKEN_EXPIRES as SignOptions['expiresIn'],
  };
  const refreshTokenOptions: SignOptions = {
    expiresIn: env.REFRESH_TOKEN_EXPIRES as SignOptions['expiresIn'],
  };

  const accessToken = jwt.sign(accessPayload, env.JWT_SECRET as Secret, accessTokenOptions);
  const refreshToken = jwt.sign(refreshPayload, env.JWT_REFRESH_SECRET as Secret, refreshTokenOptions);

  return { accessToken, refreshToken };
}

export function verifyAccessToken(token: string): IJwtPayload {
  return jwt.verify(token, env.JWT_SECRET as Secret) as IJwtPayload;
}

export function verifyRefreshToken(token: string): IJwtPayload {
  return jwt.verify(token, env.JWT_REFRESH_SECRET as Secret) as IJwtPayload;
}

export function setTokenCookies(res: Response, tokens: ITokenPair): void {
  const isProduction = env.NODE_ENV === 'production';

  res.cookie('accessToken', tokens.accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: 15 * 60 * 1000, // 15 mins
  });

  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/api/v1/auth',
  });
}

export function clearTokenCookies(res: Response): void {
  const isProduction = env.NODE_ENV === 'production';

  res.cookie('accessToken', '', {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    expires: new Date(0),
  });

  res.cookie('refreshToken', '', {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    expires: new Date(0),
    path: '/api/v1/auth',
  });
}
