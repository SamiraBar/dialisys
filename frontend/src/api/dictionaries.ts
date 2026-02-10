import apiClient from './client';
import type { DictionaryName, BaseDictionary } from '@/types';

export const dictionariesApi = {
    async getAll(name: DictionaryName, query?: string): Promise<BaseDictionary[]> {
        const params = query ? { q: query } : {};
        const res = await apiClient.get<BaseDictionary[]>(`/dict/${name}`, { params });
        return res.data;
    },

    async getOne(name: DictionaryName, id: string): Promise<BaseDictionary> {
        const res = await apiClient.get<BaseDictionary>(`/dict/${name}/${id}`);
        return res.data;
    },

    async create(name: DictionaryName, data: Partial<BaseDictionary>): Promise<BaseDictionary> {
        const res = await apiClient.post<BaseDictionary>(`/dict/${name}`, data);
        return res.data;
    },

    async update(name: DictionaryName, id: string, data: Partial<BaseDictionary>): Promise<BaseDictionary> {
        const res = await apiClient.put<BaseDictionary>(`/dict/${name}/${id}`, data);
        return res.data;
    },

    async delete(name: DictionaryName, id: string): Promise<void> {
        await apiClient.delete(`/dict/${name}/${id}`);
    },
};