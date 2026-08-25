import { fetchApi } from './api';
import { API_ROUTES, Project, ApiResponse, PaginationQuery } from '@axivare/shared';

export const projectService = {
  getProjects: (query?: PaginationQuery): Promise<ApiResponse<Project[]>> => {
    return fetchApi<Project[]>(API_ROUTES.PROJECTS.BASE, query as Record<string, unknown>);
  },
  getProjectBySlug: (slug: string): Promise<ApiResponse<Project>> => {
    return fetchApi<Project>(API_ROUTES.PROJECTS.BY_SLUG(slug));
  },
};
