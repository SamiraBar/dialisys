<template>
  <a-modal
    :open="visible"
    :title="title"
    :width="600"
    @cancel="handleClose"
    :footer="null"
  >
    <div class="dictionary-modal">
      <a-input-search
        v-model:value="searchQuery"
        placeholder="Поиск по первым символам"
        @search="handleSearch"
        style="margin-bottom: 16px"
      />

      <a-button
        type="primary"
        block
        @click="showAddForm = true"
        style="margin-bottom: 16px"
      >
        <template #icon><plus-outlined /></template>
        Добавить новую запись
      </a-button>

      <a-card v-if="showAddForm" style="margin-bottom: 16px" size="small">
        <a-form layout="vertical" @submit.prevent="handleAdd">
          <a-form-item label="Название" required>
            <a-input v-model:value="newItem.name" />
          </a-form-item>
          <a-form-item label="Описание">
            <a-textarea v-model:value="newItem.description" :rows="2" />
          </a-form-item>
          <a-form-item v-if="category" label="Категория">
            <a-select v-model:value="newItem.category">
              <a-select-option value="venous">Венозные</a-select-option>
              <a-select-option value="arterial">Артериальные</a-select-option>
            </a-select>
          </a-form-item>
          <a-space>
            <a-button type="primary" html-type="submit">Добавить</a-button>
            <a-button @click="cancelAdd">Отмена</a-button>
          </a-space>
        </a-form>
      </a-card>


      <a-spin :spinning="store.isLoading(dictionaryName)">
        <div class="items-list">
          <template v-if="category">
            <div v-for="cat in categories" :key="cat.value" class="category-group">
              <h4>{{ cat.label }}</h4>
              <div
                v-for="item in getItemsByCategory(cat.value)"
                :key="item.id"
                class="item-row"
              >
                <span>{{ item.name }}</span>
                <a-button
                  type="text"
                  danger
                  size="small"
                  @click="handleDelete(item.id)"
                >
                  <template #icon><delete-outlined /></template>
                </a-button>
              </div>
            </div>
          </template>
          <template v-else>
            <div
              v-for="item in items"
              :key="item.id"
              class="item-row"
            >
              <span>{{ item.name }}</span>
              <a-button
                type="text"
                danger
                size="small"
                @click="handleDelete(item.id)"
              >
                <template #icon><delete-outlined /></template>
              </a-button>
            </div>
          </template>
          <a-empty v-if="items.length === 0" description="Нет данных" />
        </div>
      </a-spin>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import { useDictionariesStore } from '@/stores/dictionaries';
import type { DictionaryName, BaseDictionary } from '@/types';

interface Props {
  visible: boolean;
  dictionaryName: DictionaryName;
  title: string;
  category?: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:visible', 'select']);

const store = useDictionariesStore();
const searchQuery = ref('');
const showAddForm = ref(false);
const newItem = ref<Partial<BaseDictionary & { category?: string }>>({});

const items = computed(() => store.getItems(props.dictionaryName));

const categories = [
  { value: 'venous', label: 'Венозные' },
  { value: 'arterial', label: 'Артериальные' },
];

const getItemsByCategory = (cat: string) => {
  return items.value.filter((item: any) => item.category === cat);
};

const handleSearch = () => {
  store.fetchDictionary(props.dictionaryName, searchQuery.value);
};

const handleAdd = async () => {
  try {
    await store.addItem(props.dictionaryName, newItem.value);
    message.success('Элемент добавлен');
    newItem.value = {};
    showAddForm.value = false;
  } catch (error) {
    message.error('Ошибка при добавлении');
  }
};

const cancelAdd = () => {
  newItem.value = {};
  showAddForm.value = false;
};

const handleDelete = async (id: string) => {
  try {
    await store.deleteItem(props.dictionaryName, id);
    message.success('Элемент удалён');
  } catch (error) {
    message.error('Ошибка при удалении');
  }
};

const handleClose = () => {
  emit('update:visible', false);
  searchQuery.value = '';
  showAddForm.value = false;
};

watch(
  () => props.visible,
  (visible) => {
    if (visible && items.value.length === 0) {
      store.fetchDictionary(props.dictionaryName);
    }
  }
);
</script>

<style scoped>
.dictionary-modal {
  max-height: 500px;
}

.items-list {
  max-height: 400px;
  overflow-y: auto;
}

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 1px solid #f0f0f0;
}

.item-row:hover {
  background-color: #fafafa;
}

.category-group {
  margin-bottom: 16px;
}

.category-group h4 {
  margin-bottom: 8px;
  color: #1890ff;
}
</style>
