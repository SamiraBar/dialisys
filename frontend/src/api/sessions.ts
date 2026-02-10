import apiClient from './client';
import type { DialysisSession } from '@/types';

export const sessionsApi = {
  getAll: async () => {
    return apiClient.get('/sessions');
  },

  getOne: async (id: string) => {
    return apiClient.get(`/sessions/${id}`);
  },

  create: async (data: Partial<DialysisSession>) => {
    return apiClient.post('/sessions', data);
  },

  update: async (id: string, data: Partial<DialysisSession>) => {
    return apiClient.put(`/sessions/${id}`, data);
  },

  delete: async (id: string) => {
    return apiClient.delete(`/sessions/${id}`);
  },
};
