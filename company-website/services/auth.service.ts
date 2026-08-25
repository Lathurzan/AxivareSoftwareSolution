import { postApi, fetchApi } from './api';
import { API_ROUTES, AuthLoginInput, AuthRegisterInput, User, ApiResponse } from '@axivare/shared';

export const authService = {
  login: (data: AuthLoginInput): Promise<ApiResponse<{ user: User; token: string }>> => {
    return postApi<{ user: User; token: string }, AuthLoginInput>(API_ROUTES.AUTH.LOGIN, data);
  },
  register: (data: AuthRegisterInput): Promise<ApiResponse<{ user: User; token: string }>> => {
    return postApi<{ user: User; token: string }, AuthRegisterInput>(API_ROUTES.AUTH.REGISTER, data);
  },
  getMe: (): Promise<ApiResponse<User>> => {
    return fetchApi<User>(API_ROUTES.AUTH.ME);
  },
};
