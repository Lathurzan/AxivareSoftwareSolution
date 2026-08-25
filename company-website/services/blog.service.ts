import { fetchApi } from './api';
import { API_ROUTES, Blog, ApiResponse, PaginationQuery } from '@axivare/shared';

export const blogService = {
  getBlogs: (query?: PaginationQuery): Promise<ApiResponse<Blog[]>> => {
    return fetchApi<Blog[]>(API_ROUTES.BLOGS.BASE, query as Record<string, unknown>);
  },
  getBlogBySlug: (slug: string): Promise<ApiResponse<Blog>> => {
    return fetchApi<Blog>(API_ROUTES.BLOGS.BY_SLUG(slug));
  },
};
