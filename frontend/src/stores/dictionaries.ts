import { defineStore } from 'pinia';
import { reactive } from 'vue';
import { dictionariesApi } from '@/api/dictionaries';
import type { DictionaryName, BaseDictionary } from '@/types';

export const useDictionariesStore = defineStore('dictionaries', () => {
    const cache = reactive(new Map<DictionaryName, BaseDictionary[]>());
    const loading = reactive(new Map<DictionaryName, boolean>());

    const isLoading = (name: DictionaryName) => loading.get(name) ?? false;
    const getItems = (name: DictionaryName) => cache.get(name) ?? [];

    const fetchDictionary = async (name: DictionaryName, query?: string) => {
        loading.set(name, true);
        try {
            const data = await dictionariesApi.getAll(name, query); // BaseDictionary[]
            if (!query) cache.set(name, data);
            return data;
        } catch (e) {
            if (!query) cache.set(name, []);
            return [];
        } finally {
            loading.set(name, false);
        }
    };

    const addItem = async (name: DictionaryName, item: Partial<BaseDictionary>) => {
        const newItem = await dictionariesApi.create(name, item); // BaseDictionary
        const items = cache.get(name) ?? [];
        cache.set(name, [...items, newItem]);
        return newItem;
    };

    const deleteItem = async (name: DictionaryName, id: string) => {
        await dictionariesApi.delete(name, id);
        const items = cache.get(name) ?? [];
        cache.set(name, items.filter((i) => i.id !== id));
    };

    return { cache, loading, isLoading, getItems, fetchDictionary, addItem, deleteItem };
});