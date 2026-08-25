import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import mongoose from 'mongoose';
import { AppError } from '../utils/appError';
import { sendErrorResponse } from '../utils/apiResponse';
import { logger } from '../logs/logger';
import { env } from '../config/env.config';

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response {
  logger.error({ err }, 'Error caught in global handler');

  if (err instanceof AppError) {
    return sendErrorResponse(res, err.message, err.statusCode, err.errors);
  }

  if (err instanceof ZodError) {
    const formattedErrors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return sendErrorResponse(res, 'Validation failed', 400, formattedErrors);
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const formattedErrors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return sendErrorResponse(res, 'Database validation error', 400, formattedErrors);
  }

  if (err instanceof mongoose.Error.CastError) {
    return sendErrorResponse(res, `Invalid format for field: ${err.path}`, 400, [
      { field: err.path, message: `Invalid ObjectId or data type` },
    ]);
  }

  if (err.code === 11000) {
    const keys = Object.keys(err.keyValue || {});
    const field = keys.length > 0 ? keys[0] : 'field';
    return sendErrorResponse(res, `A record with this ${field} already exists`, 409, [
      { field, message: `${field} must be unique` },
    ]);
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return sendErrorResponse(res, 'Invalid or expired token', 401);
  }

  const statusCode = err.statusCode || 500;
  const message = env.NODE_ENV === 'production' ? 'Internal server error' : err.message || 'Internal server error';

  return sendErrorResponse(res, message, statusCode);
}
