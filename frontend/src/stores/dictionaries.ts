import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { dictionariesApi } from '@/api/dictionaries';
import type { DictionaryName, BaseDictionary } from '@/types';

export const useDictionariesStore = defineStore('dictionaries', () => {
  const cache = ref<Map<DictionaryName, any[]>>(new Map());
  const loading = ref<Map<DictionaryName, boolean>>(new Map());

  const isLoading = (name: DictionaryName) => {
    return loading.value.get(name) || false;
  };

  const getItems = computed(() => {
    return (name: DictionaryName) => cache.value.get(name) || [];
  });

  const fetchDictionary = async (name: DictionaryName, query?: string) => {
    loading.value.set(name, true);
    try {
      const data = await dictionariesApi.getAll(name, query);
      if (!query) {
        cache.value.set(name, data);
      }
      return data;
    } finally {
      loading.value.set(name, false);
    }
  };

  const addItem = async (name: DictionaryName, item: Partial<BaseDictionary>) => {
    const newItem = await dictionariesApi.create(name, item);
    const items = cache.value.get(name) || [];
    cache.value.set(name, [...items, newItem]);
    return newItem;
  };

  const deleteItem = async (name: DictionaryName, id: string) => {
    await dictionariesApi.delete(name, id);
    const items = cache.value.get(name) || [];
    cache.value.set(
      name,
      items.filter((item) => item.id !== id)
    );
  };

  return {
    cache,
    loading,
    isLoading,
    getItems,
    fetchDictionary,
    addItem,
    deleteItem,
  };
});
