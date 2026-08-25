import { Response } from 'express';
import { IApiResponse, IPaginationMeta } from '../interfaces/base.interface';

export function sendSuccessResponse<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: IPaginationMeta
): Response {
  const response: IApiResponse<T> = {
    success: true,
    message,
    data,
    meta,
  };
  return res.status(statusCode).json(response);
}

export function sendErrorResponse(
  res: Response,
  message = 'An error occurred',
  statusCode = 400,
  errors?: Array<{ field?: string; message: string }>
): Response {
  const response: IApiResponse = {
    success: false,
    message,
    errors: errors || [{ message }],
  };
  return res.status(statusCode).json(response);
}
