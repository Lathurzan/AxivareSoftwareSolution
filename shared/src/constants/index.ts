export const APP_CONFIG = {
  appName: 'Axivare Software Solution',
  appDescription: 'Enterprise Software Engineering, Cloud Architecture & AI Platform Solutions',
  domain: 'https://axivare.com',
  contactEmail: 'contact@axivare.com',
  supportEmail: 'support@axivare.com',
  defaultPageLimit: 10,
} as const;

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    REFRESH: '/api/v1/auth/refresh',
    ME: '/api/v1/auth/me',
  },
  BLOGS: {
    BASE: '/api/v1/blogs',
    BY_SLUG: (slug: string) => `/api/v1/blogs/${slug}`,
  },
  PROJECTS: {
    BASE: '/api/v1/projects',
    BY_SLUG: (slug: string) => `/api/v1/projects/${slug}`,
  },
  SERVICES: {
    BASE: '/api/v1/services',
    BY_SLUG: (slug: string) => `/api/v1/services/${slug}`,
  },
  CAREERS: {
    BASE: '/api/v1/careers',
    BY_SLUG: (slug: string) => `/api/v1/careers/${slug}`,
  },
  CONTACT: {
    BASE: '/api/v1/contact',
  },
  UPLOADS: {
    CLOUDINARY_SIGNATURE: '/api/v1/uploads/signature',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
] as const;
