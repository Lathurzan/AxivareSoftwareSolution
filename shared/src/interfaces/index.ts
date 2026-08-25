import { UserRole, ProjectCategory, BlogCategory, ServiceCategory, CareerDepartment, ContactStatus } from '../enums';

export interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
  error?: string;
  statusCode: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  client: string;
  category: ProjectCategory;
  coverImage: string;
  galleryImages: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
  contentMarkdown: string;
  completedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  category: BlogCategory;
  coverImage: string;
  author: BlogAuthor;
  readTimeMinutes: number;
  published: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ServiceCategory;
  iconName: string;
  features: ServiceFeature[];
  benefits: string[];
  deliverables: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  department: CareerDepartment;
  location: string;
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT';
  experienceLevel: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  companyName?: string;
  phoneNumber?: string;
  serviceCategory?: ServiceCategory;
  message: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt: string;
}
