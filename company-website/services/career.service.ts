import { fetchApi, postApi } from './api';
import { API_ROUTES, Career, CareerApplicationInput, ApiResponse } from '@axivare/shared';

export const careerService = {
  getCareers: (): Promise<ApiResponse<Career[]>> => {
    return fetchApi<Career[]>(API_ROUTES.CAREERS.BASE);
  },
  getCareerBySlug: (slug: string): Promise<ApiResponse<Career>> => {
    return fetchApi<Career>(API_ROUTES.CAREERS.BY_SLUG(slug));
  },
  applyForCareer: (data: CareerApplicationInput): Promise<ApiResponse<{ applied: boolean }>> => {
    return postApi<{ applied: boolean }, CareerApplicationInput>(`${API_ROUTES.CAREERS.BASE}/apply`, data);
  },
};
