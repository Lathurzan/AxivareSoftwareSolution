import { fetchApi } from './api';
import { API_ROUTES, Service, ApiResponse } from '@axivare/shared';

export const serviceService = {
  getServices: (): Promise<ApiResponse<Service[]>> => {
    return fetchApi<Service[]>(API_ROUTES.SERVICES.BASE);
  },
  getServiceBySlug: (slug: string): Promise<ApiResponse<Service>> => {
    return fetchApi<Service>(API_ROUTES.SERVICES.BY_SLUG(slug));
  },
};
