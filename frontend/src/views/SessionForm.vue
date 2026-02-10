<template>
  <div class="page-container">
    <a-card title="Сеанс гемодиализа" class="content-card">
      <h3>Назначения сеанса гемодиализа</h3>
      
      <a-form layout="vertical">
        <a-form-item label="Программа аппарата">
          <a-segmented
            v-model:value="session.program"
            :options="['HD', 'HDF', 'UF']"
          />
        </a-form-item>

        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="Диализатор">
              <a-space style="width: 100%">
                <a-select
                  v-model:value="session.dialyzerId"
                  style="width: 300px"
                  placeholder="Выберите диализатор"
                  show-search
                  :filter-option="filterOption"
                >
                  <a-select-option
                    v-for="item in dialyzers"
                    :key="item.id"
                    :value="item.id"
                  >
                    {{ item.name }}
                  </a-select-option>
                </a-select>
                <a-button @click="openDictionaryModal('dialyzers', 'Диализаторы')">
                  Справочник
                </a-button>
              </a-space>
            </a-form-item>
          </a-col>

          <a-col :span="12">
            <a-form-item label="Концентратор">
              <a-space style="width: 100%">
                <a-select
                  v-model:value="session.concentratorId"
                  style="width: 200px"
                  placeholder="Выберите концентратор"
                >
                  <a-select-option
                    v-for="item in concentrators"
                    :key="item.id"
                    :value="item.id"
                  >
                    {{ item.name }}
                  </a-select-option>
                </a-select>
                <a-button @click="openDictionaryModal('concentrators', 'Концентраторы')">
                  Справочник
                </a-button>
                <a-input-number
                  v-model:value="session.concentratorVolume"
                  :min="0"
                  placeholder="Объём (л)"
                  style="width: 120px"
                />
              </a-space>
            </a-form-item>
          </a-col>
        </a-row>

        <a-form-item label="Тип инъекции">
          <a-radio-group v-model:value="session.injectionType">
            <a-radio value="needle">Игла</a-radio>
            <a-radio value="catheter">Катетер</a-radio>
          </a-radio-group>
        </a-form-item>

        <div v-if="session.injectionType === 'needle'">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="Справочник 'Иглы'">
                <a-space>
                  <a-select
                    v-model:value="session.needleId"
                    style="width: 300px"
                    placeholder="Выберите иглу"
                  >
                    <a-select-option
                      v-for="item in needles"
                      :key="item.id"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </a-select-option>
                  </a-select>
                  <a-button @click="openDictionaryModal('needles', 'Иглы', true)">
                    Справочник
                  </a-button>
                </a-space>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="Справочник 'Типы игл'">
                <a-space>
                  <a-select
                    v-model:value="session.needleTypeId"
                    style="width: 300px"
                    placeholder="Выберите тип иглы"
                  >
                    <a-select-option
                      v-for="item in needleTypes"
                      :key="item.id"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </a-select-option>
                  </a-select>
                  <a-button @click="openDictionaryModal('needle-types', 'Типы игл')">
                    Справочник
                  </a-button>
                </a-space>
              </a-form-item>
            </a-col>
          </a-row>
        </div>

        <div v-if="session.injectionType === 'catheter'">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="Справочник 'Катетеры'">
                <a-space>
                  <a-select
                    v-model:value="session.catheterId"
                    style="width: 300px"
                    placeholder="Выберите катетер"
                  >
                    <a-select-option
                      v-for="item in catheters"
                      :key="item.id"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </a-select-option>
                  </a-select>
                  <a-button @click="openDictionaryModal('catheters', 'Катетеры')">
                    Справочник
                  </a-button>
                </a-space>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="Справочник 'Типы катетеров'">
                <a-space>
                  <a-select
                    v-model:value="session.catheterTypeId"
                    style="width: 300px"
                    placeholder="Выберите тип катетера"
                  >
                    <a-select-option
                      v-for="item in catheterTypes"
                      :key="item.id"
                      :value="item.id"
                    >
                      {{ item.name }}
                    </a-select-option>
                  </a-select>
                  <a-button @click="openDictionaryModal('catheter-types', 'Типы катетеров')">
                    Справочник
                  </a-button>
                </a-space>
              </a-form-item>
            </a-col>
          </a-row>
        </div>

        <a-row :gutter="16">
          <a-col :span="8">
            <a-form-item label="Бикарбонат">
              <a-space>
                <a-input-number
                  v-model:value="session.bicarbonateValue"
                  :min="0"
                  placeholder="Значение"
                />
                <a-select
                  v-model:value="session.bicarbonateUnit"
                  style="width: 100px"
                  placeholder="Единицы"
                >
                  <a-select-option value="г/л">г/л</a-select-option>
                  <a-select-option value="ммоль/л">ммоль/л</a-select-option>
                </a-select>
              </a-space>
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="Сухой вес пациента (кг)">
              <a-input-number
                v-model:value="session.dryWeight"
                :min="0"
                style="width: 100%"
              />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="Антикоагуляция">
              <a-input v-model:value="session.anticoagulation" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-button type="primary" @click="handleSave" :loading="sessionStore.loading">
          Сохранить сеанс
        </a-button>
      </a-form>
    </a-card>

    <DictionaryModal
      v-model:visible="dictionaryModal.visible"
      :dictionary-name="dictionaryModal.name"
      :title="dictionaryModal.title"
      :category="dictionaryModal.category"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { useDictionariesStore } from '@/stores/dictionaries';
import { useSessionStore } from '@/stores/session';
import DictionaryModal from '@/components/dictionaries/DictionaryModal.vue';
import type { DictionaryName } from '@/types';

const dictionariesStore = useDictionariesStore();
const sessionStore = useSessionStore();

const session = computed(() => sessionStore.currentSession);

const dictionaryModal = ref({
  visible: false,
  name: '' as DictionaryName,
  title: '',
  category: false,
});

const dialyzers = computed(() => dictionariesStore.getItems('dialyzers'));
const concentrators = computed(() => dictionariesStore.getItems('concentrators'));
const needles = computed(() => dictionariesStore.getItems('needles'));
const needleTypes = computed(() => dictionariesStore.getItems('needle-types'));
const catheters = computed(() => dictionariesStore.getItems('catheters'));
const catheterTypes = computed(() => dictionariesStore.getItems('catheter-types'));

const filterOption = (input: string, option: any) => {
  return option.children[0].children.toLowerCase().includes(input.toLowerCase());
};

const openDictionaryModal = (name: DictionaryName, title: string, category = false) => {
  dictionaryModal.value = {
    visible: true,
    name,
    title,
    category,
  };
};

const handleSave = async () => {
  try {
    await sessionStore.saveSession();
    message.success('Сеанс успешно сохранён');
    sessionStore.resetSession();
  } catch (error) {
    message.error('Ошибка при сохранении сеанса');
  }
};

onMounted(() => {
  dictionariesStore.fetchDictionary('dialyzers');
  dictionariesStore.fetchDictionary('concentrators');
  dictionariesStore.fetchDictionary('needles');
  dictionariesStore.fetchDictionary('needle-types');
  dictionariesStore.fetchDictionary('catheters');
  dictionariesStore.fetchDictionary('catheter-types');
  dictionariesStore.fetchDictionary('drugs');
  dictionariesStore.fetchDictionary('dose-units');
  dictionariesStore.fetchDictionary('intake-routes');
  dictionariesStore.fetchDictionary('frequencies');
});
</script>

<style scoped>
h3 {
  margin-bottom: 24px;
  color: #262626;
}
</style>
