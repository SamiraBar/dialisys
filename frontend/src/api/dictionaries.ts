import apiClient from './client';
import type { DictionaryName, BaseDictionary } from '@/types';

export const dictionariesApi = {
  getAll: async (name: DictionaryName, query?: string) => {
    const params = query ? { q: query } : {};
    return apiClient.get(`/dict/${name}`, { params });
  },

  getOne: async (name: DictionaryName, id: string) => {
    return apiClient.get(`/dict/${name}/${id}`);
  },

  create: async (name: DictionaryName, data: Partial<BaseDictionary>) => {
    return apiClient.post(`/dict/${name}`, data);
  },

  update: async (name: DictionaryName, id: string, data: Partial<BaseDictionary>) => {
    return apiClient.put(`/dict/${name}/${id}`, data);
  },

  delete: async (name: DictionaryName, id: string) => {
    return apiClient.delete(`/dict/${name}/${id}`);
  },
};
