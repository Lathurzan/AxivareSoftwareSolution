import { ApiResponse, PaginationMeta } from '../interfaces';

export function createSuccessResponse<T>(
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: PaginationMeta
): ApiResponse<T> {
  return {
    success: true,
    message,
    data,
    meta,
    statusCode,
  };
}

export function createErrorResponse<T>(
  error: string,
  statusCode = 400,
  message = 'An error occurred'
): ApiResponse<T> {
  return {
    success: false,
    message,
    data: null as unknown as T,
    error,
    statusCode,
  };
}
