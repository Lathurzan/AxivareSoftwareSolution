import { apiClient } from '../lib/axios';
import { ApiResponse } from '@axivare/shared';

export async function fetchApi<T>(url: string, params?: Record<string, unknown>): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>(url, { params });
  return response.data;
}

export async function postApi<T, D>(url: string, data: D): Promise<ApiResponse<T>> {
  const response = await apiClient.post<ApiResponse<T>>(url, data);
  return response.data;
}
