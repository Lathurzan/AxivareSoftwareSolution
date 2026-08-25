import { postApi } from './api';
import { API_ROUTES, ContactInput, ContactMessage, ApiResponse } from '@axivare/shared';

export const contactService = {
  submitContactMessage: (data: ContactInput): Promise<ApiResponse<ContactMessage>> => {
    return postApi<ContactMessage, ContactInput>(API_ROUTES.CONTACT.BASE, data);
  },
};
