<template>
  <a-card title="Назначения после сеанса" class="content-card">
    <a-form layout="vertical">
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="Лекарственный препарат">
            <a-space style="width: 100%">
              <a-select
                  v-model:value="form.drugId"
                  style="width: 100%"
                  placeholder="Спр. 'Препараты'"
                  show-search
                  :filter-option="filterOption"
              >
                <a-select-option
                    v-for="item in drugs"
                    :key="item.id"
                    :value="item.id"
                >
                  {{ item.name }}
                </a-select-option>
              </a-select>
              <a-button @click="openDict('drugs', 'Препараты')">Справочник</a-button>
            </a-space>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Путь приёма">
            <a-space style="width: 100%">
              <a-select
                  v-model:value="form.intakeRouteId"
                  style="width: 100%"
                  placeholder="Спр. 'Путь приема'"
              >
                <a-select-option
                    v-for="item in intakeRoutes"
                    :key="item.id"
                    :value="item.id"
                >
                  {{ item.name }}
                </a-select-option>
              </a-select>
              <a-button @click="openDict('intake-routes', 'Путь приема')">Справочник</a-button>
            </a-space>
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Дозировка">
            <a-space style="width: 100%">
              <a-input-number
                  v-model:value="form.dosage"
                  :min="0"
                  placeholder="Значение"
                  style="width: 80px"
              />
              <a-select
                  v-model:value="form.doseUnitId"
                  style="width: 100px"
                  placeholder="Спр. 'Дозы препаратов'"
              >
                <a-select-option
                    v-for="item in doseUnits"
                    :key="item.id"
                    :value="item.id"
                >
                  {{ item.name }}
                </a-select-option>
              </a-select>
              <a-button @click="openDict('dose-units', 'Дозы препаратов')">Справочник</a-button>
            </a-space>
          </a-form-item>
        </a-col>
      </a-row>
      <a-form-item label="Номера сеансов">
        <a-space>
          <a-button
              v-for="n in 7"
              :key="n"
              :type="form.sessionNumbers.includes(n) ? 'primary' : 'default'"
              @click="toggleSessionNumber(n)"
          >
            {{ n }}
          </a-button>
        </a-space>
      </a-form-item>
      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="Начало приёма">
            <a-date-picker
                v-model:value="form.startDate"
                format="DD.MM.YYYY"
                value-format="YYYY-MM-DD"
                style="width: 100%"
                placeholder="DD.MM.YYYY"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Конец приёма">
            <a-date-picker
                v-model:value="form.endDate"
                format="DD.MM.YYYY"
                value-format="YYYY-MM-DD"
                style="width: 100%"
                placeholder="DD.MM.YYYY"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Количество сеансов">
            <a-input-number
                :value="form.sessionNumbers.length"
                disabled
                style="width: 100%"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-button type="primary" @click="addPrescription">
        Сформировать
      </a-button>
      <div class="form-hint">Выбранные номера сеансов добавляются в таблицу ниже.</div>
    </a-form>

    <!-- Таблица назначений -->
    <h4>Список назначений после сеансов</h4>
    <a-table
        :columns="columns"
        :data-source="session.postSessionPrescriptions || []"
        :row-key="(r: any, i: number) => r.id || String(i)"
        size="small"
        bordered
    >
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'drug'">
          {{ getDrugName(record.drugId) }}
        </template>
        <template v-else-if="column.key === 'route'">
          {{ getIntakeRouteName(record.intakeRouteId) }}
        </template>
        <template v-else-if="column.key === 'dosage'">
          {{ record.dosage }} {{ getDoseUnitName(record.doseUnitId) }}
        </template>
        <template v-else-if="column.key === 'startDate'">
          {{ record.startDate ? dayjs(record.startDate).format('DD.MM.YYYY') : '—' }}
        </template>
        <template v-else-if="column.key === 'endDate'">
          {{ record.endDate ? dayjs(record.endDate).format('DD.MM.YYYY') : '—' }}
        </template>
        <template v-else-if="column.key === 'sessionNumbers'">
          {{ (record.sessionNumbers || []).sort((a: number, b: number) => a - b).join(', ') }}
        </template>
        <template v-else-if="column.key === 'days'">
          {{ daysBetween(record.startDate, record.endDate) }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-button type="text" danger size="small" @click="removePrescription(index)">
            <template #icon><DeleteOutlined /></template>
          </a-button>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { message } from 'ant-design-vue';
import { DeleteOutlined } from '@ant-design/icons-vue';
import dayjs from 'dayjs';
import { useDictionariesStore } from '@/stores/dictionaries';
import { useSessionStore } from '@/stores/session';
import type { DictionaryName } from '@/types';

const emit = defineEmits<{
  (e: 'open-dictionary', payload: { name: DictionaryName; title: string; category?: boolean }): void;
}>();

const dictionariesStore = useDictionariesStore();
const sessionStore = useSessionStore();

const session = computed(() => sessionStore.currentSession);

const form = ref({
  drugId: undefined as string | undefined,
  intakeRouteId: undefined as string | undefined,
  dosage: undefined as number | undefined,
  doseUnitId: undefined as string | undefined,
  sessionNumbers: [] as number[],
  startDate: undefined as string | undefined,
  endDate: undefined as string | undefined,
});

const drugs = computed(() => dictionariesStore.getItems('drugs'));
const doseUnits = computed(() => dictionariesStore.getItems('dose-units'));
const intakeRoutes = computed(() => dictionariesStore.getItems('intake-routes'));

const filterOption = (input: string, option: any) => {
  const label = option?.children?.[0]?.children ?? option?.label ?? '';
  return String(label).toLowerCase().includes(input.toLowerCase());
};

const openDict = (name: DictionaryName, title: string, category = false) => {
  emit('open-dictionary', { name, title, category });
};

const toggleSessionNumber = (n: number) => {
  const arr = form.value.sessionNumbers;
  const i = arr.indexOf(n);
  if (i === -1) arr.push(n);
  arr.sort((a: number, b: number) => a - b);
  arr.sort((a, b) => a - b);
};

const addPrescription = () => {
  const f = form.value;
  if (!f.drugId || !f.intakeRouteId || f.dosage == null || !f.doseUnitId || !f.startDate || !f.endDate) {
    message.warning('Заполните препарат, путь приёма, дозировку, единицу, даты начала и конца приёма.');
    return;
  }
  if (f.sessionNumbers.length === 0) {
    message.warning('Выберите хотя бы один номер сеанса.');
    return;
  }
  sessionStore.addPostSessionPrescription({
    drugId: f.drugId,
    intakeRouteId: f.intakeRouteId,
    dosage: f.dosage,
    doseUnitId: f.doseUnitId,
    sessionNumbers: [...f.sessionNumbers],
    startDate: f.startDate,
    endDate: f.endDate,
  });
  message.success('Назначение добавлено в список');
  form.value = {
    drugId: undefined,
    intakeRouteId: undefined,
    dosage: undefined,
    doseUnitId: undefined,
    sessionNumbers: [],
    startDate: f.startDate,
    endDate: f.endDate,
  };
};

const removePrescription = (index: number) => {
  sessionStore.removePostSessionPrescription(index);
};

const columns = [
  { title: 'Лекарственный препарат', key: 'drug', dataIndex: 'drugId', width: 180 },
  { title: 'Путь приема', key: 'route', dataIndex: 'intakeRouteId', width: 120 },
  { title: 'Дозировка', key: 'dosage', dataIndex: 'dosage', width: 100 },
  { title: 'Начало приёма', key: 'startDate', dataIndex: 'startDate', width: 110 },
  { title: 'Конец приёма', key: 'endDate', dataIndex: 'endDate', width: 110 },
  { title: 'Номер сеанса', key: 'sessionNumbers', width: 100 },
  { title: 'Дней', key: 'days', width: 60 },
  { title: '', key: 'action', width: 50 },
];

const getDrugName = (id: string) => drugs.value.find((d) => d.id === id)?.name ?? id;
const getIntakeRouteName = (id: string) => intakeRoutes.value.find((r) => r.id === id)?.name ?? id;
const getDoseUnitName = (id: string) => doseUnits.value.find((u) => u.id === id)?.name ?? id;

const daysBetween = (start: string, end: string) => {
  if (!start || !end) return '—';
  const a = dayjs(start);
  const b = dayjs(end);
  return b.diff(a, 'day') + 1;
};
</script>

<style scoped>
.content-card {
  margin-bottom: 24px;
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
</style>