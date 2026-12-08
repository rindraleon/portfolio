import { apiRequest } from '@/api/http';
import type {
  Category,
  ContactPayload,
  Education,
  Experience,
  Profile,
  Project,
  SiteSettings,
  Skill,
  Technology,
} from '@/types';

export const profileService = {
  get: () => apiRequest<Profile>('/profile'),
};

export const settingsService = {
  getPublic: () => apiRequest<SiteSettings>('/settings/public'),
};

export const projectsService = {
  list: (params?: { featured?: boolean; limit?: number; category?: string; technology?: string }) =>
    apiRequest<Project[]>('/projects', {
      query: {
        limit: Math.min(params?.limit ?? 50, 100),
        featured: params?.featured,
        category: params?.category,
        technology: params?.technology,
      },
    }),
  getBySlug: (slug: string) => apiRequest<Project>(`/projects/${encodeURIComponent(slug)}`),
};

export const categoriesService = {
  list: () => apiRequest<Category[]>('/categories'),
};

export const technologiesService = {
  list: () => apiRequest<Technology[]>('/technologies'),
};

export const skillsService = {
  list: () => apiRequest<Skill[]>('/skills'),
};

export const experiencesService = {
  list: () => apiRequest<Experience[]>('/experiences'),
};

export const educationService = {
  list: () => apiRequest<Education[]>('/education'),
};

export const contactService = {
  send: (payload: ContactPayload) =>
    apiRequest<{ id: string }>('/contact', { method: 'POST', body: payload }),
};
