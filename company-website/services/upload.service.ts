import { fetchApi } from './api';
import { API_ROUTES, ApiResponse } from '@axivare/shared';

export const uploadService = {
  getCloudinarySignature: (): Promise<ApiResponse<{ signature: string; timestamp: number; apiKey: string }>> => {
    return fetchApi<{ signature: string; timestamp: number; apiKey: string }>(API_ROUTES.UPLOADS.CLOUDINARY_SIGNATURE);
  },
};
