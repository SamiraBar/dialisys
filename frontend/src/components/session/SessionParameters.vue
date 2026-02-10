<template>
  <a-card class="content-card">
    <template #title>
      <a-row align="middle" justify="space-between">
        <span>Сеанс гемодиализа</span>
        <span class="month-badge">№ месяце: {{ monthNumber }}</span>
      </a-row>
    </template>

    <h3>Назначения сеанса гемодиализа</h3>
    <a-form layout="vertical">
      <a-form-item label="Программа аппарата">
        <a-segmented
            v-model:value="session.program"
            :options="['HD', 'HDF', 'UF']"
        />
        <div class="form-hint">Может быть выбрана только одна программа</div>
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Диализатор">
            <a-space style="width: 100%">
              <a-select
                  v-model:value="session.dialyzerId"
                  style="width: 300px"
                  placeholder="Спр. 'Диализаторы'"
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
              <a-button @click="openDict('dialyzers', 'Диализаторы')">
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
                  placeholder="Спр. 'Концентраторы'"
              >
                <a-select-option
                    v-for="item in concentrators"
                    :key="item.id"
                    :value="item.id"
                >
                  {{ item.name }}
                </a-select-option>
              </a-select>
              <a-button @click="openDict('concentrators', 'Концентраторы')">
                Справочник
              </a-button>
              <a-input-number
                  v-model:value="session.concentratorVolume"
                  :min="0"
                  placeholder="Объём л."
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
        <div class="form-hint">
          Может быть выбран только один тип инъекции. В зависимости от выбора становятся доступны поля «Иглы» или «Катетер»; оба типа — обязательные поля.
        </div>
      </a-form-item>

      <template v-if="session.injectionType === 'needle'">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="Спр. 'Иглы'">
              <a-space style="width: 100%">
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
                <a-button @click="openDict('needles', 'Иглы', true)">
                  Справочник
                </a-button>
              </a-space>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="Спр. 'Типы иглы'">
              <a-space style="width: 100%">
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
                <a-button @click="openDict('needle-types', 'Типы игл')">
                  Справочник
                </a-button>
              </a-space>
            </a-form-item>
          </a-col>
        </a-row>
      </template>

      <template v-if="session.injectionType === 'catheter'">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="Спр. 'Катетеры'">
              <a-space style="width: 100%">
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
                <a-button @click="openDict('catheters', 'Катетеры')">
                  Справочник
                </a-button>
              </a-space>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="Спр. 'Типы катетеров'">
              <a-space style="width: 100%">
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
                <a-button @click="openDict('catheter-types', 'Типы катетеров')">
                  Справочник
                </a-button>
              </a-space>
            </a-form-item>
          </a-col>
        </a-row>
      </template>

      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="Бикарбонат">
            <a-space>
              <a-input-number
                  v-model:value="session.bicarbonateValue"
                  :min="0"
                  placeholder="ХХХ гр/л"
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
                placeholder="ХХХ кг"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Антикоагуляция">
            <a-input
                v-model:value="session.anticoagulation"
                placeholder="Наименование ХХХ ед"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-button type="primary" @click="emit('formulate')">
        Сформировать сеанс
      </a-button>
    </a-form>

    <!-- Сводка назначений сеанса -->
    <div v-if="sessionSummary.length > 0" class="summary-panel">
      <h4>Назначения сеанса гемодиализа</h4>
      <ul class="summary-list">
        <li v-for="(line, i) in sessionSummary" :key="i">{{ line }}</li>
      </ul>
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useDictionariesStore } from '@/stores/dictionaries';
import { useSessionStore } from '@/stores/session';
import type { DictionaryName } from '@/types';

const emit = defineEmits<{
  (e: 'open-dictionary', payload: { name: DictionaryName; title: string; category?: boolean }): void;
  (e: 'formulate'): void;
}>();

const dictionariesStore = useDictionariesStore();
const sessionStore = useSessionStore();

const session = computed(() => sessionStore.currentSession);
const monthNumber = ref(4);

const dialyzers = computed(() => dictionariesStore.getItems('dialyzers'));
const concentrators = computed(() => dictionariesStore.getItems('concentrators'));
const needles = computed(() => dictionariesStore.getItems('needles'));
const needleTypes = computed(() => dictionariesStore.getItems('needle-types'));
const catheters = computed(() => dictionariesStore.getItems('catheters'));
const catheterTypes = computed(() => dictionariesStore.getItems('catheter-types'));

const filterOption = (input: string, option: any) => {
  const label = option?.children?.[0]?.children ?? option?.label ?? '';
  return String(label).toLowerCase().includes(input.toLowerCase());
};

const openDict = (name: DictionaryName, title: string, category = false) => {
  emit('open-dictionary', { name, title, category });
};

const sessionSummary = computed(() => {
  const s = session.value;
  const lines: string[] = [];
  const prog = s.program;
  const dialyzerName = s.dialyzerId
      ? dialyzers.value.find((d) => d.id === s.dialyzerId)?.name
      : null;
  const concName = s.concentratorId
      ? concentrators.value.find((c) => c.id === s.concentratorId)?.name
      : null;
  const vol = s.concentratorVolume != null ? `${s.concentratorVolume} л.` : '';
  const inj =
      s.injectionType === 'needle'
          ? needles.value.find((n) => n.id === s.needleId)?.name ||
          needleTypes.value.find((n) => n.id === s.needleTypeId)?.name ||
          'Игла'
          : s.injectionType === 'catheter'
              ? catheters.value.find((c) => c.id === s.catheterId)?.name ||
              catheterTypes.value.find((c) => c.id === s.catheterTypeId)?.name ||
              'Катетер'
              : '';
  const bic =
      s.bicarbonateValue != null && s.bicarbonateUnit
          ? `${s.bicarbonateValue} ${s.bicarbonateUnit}`
          : '';
  const ant = s.anticoagulation ? `${s.anticoagulation} ед.` : '';
  const dry = s.dryWeight != null ? `Сухой вес ${s.dryWeight} кг.` : '';

  if (prog || dialyzerName) lines.push(`- Программа - Диализатор: ${prog || ''} ${dialyzerName || ''}`);
  if (concName || vol || inj || bic) {
    lines.push(`- Концентратор Объём - Игла/Катетер - Бикарбонат мл: ${concName || ''} ${vol} ${inj} ${bic}`);
  }
  if (ant || dry) lines.push(`- Антикоагуляция ед. Сухой вес кг.: ${ant} ${dry}`);
  return lines;
});
</script>

<style scoped>
.content-card {
  margin-bottom: 24px;
}
.month-badge {
  font-size: 14px;
  color: #666;
}
h3 {
  margin-bottom: 16px;
  color: #262626;
}
h4 {
  margin: 16px 0 8px;
  color: #262626;
  font-size: 14px;
}
.form-hint {
  font-size: 12px;
  color: #8c8c8c;
  margin-top: 4px;
}
.summary-panel {
  margin-top: 24px;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
}
.summary-list {
  margin: 0;
  padding-left: 20px;
  color: #262626;
}
</style>