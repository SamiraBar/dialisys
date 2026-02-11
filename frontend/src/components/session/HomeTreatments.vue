<template>
  <a-card title="Лечение на дому" class="content-card">
    <a-form layout="vertical">
      <a-row :gutter="16">
        <a-col :span="6">
          <a-form-item label="Лекарственный препарат">
            <a-select
                v-model:value="form.drugId"
                placeholder="Спр. 'Препараты'"
                show-search
                :filter-option="filterOption"
                style="width: 100%"
            >
              <a-select-option v-for="item in drugs" :key="item.id" :value="item.id">
                {{ item.name }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="Путь приёма">
            <a-select
                v-model:value="form.intakeRouteId"
                placeholder="Спр. 'Путь приема'"
                style="width: 100%"
            >
              <a-select-option v-for="item in intakeRoutes" :key="item.id" :value="item.id">
                {{ item.name }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="Дозировка">
            <a-space style="width: 100%">
              <a-input-number v-model:value="form.dosage" :min="0" style="width: 70px" />
              <a-select
                  v-model:value="form.doseUnitId"
                  placeholder="Ед."
                  style="width: 80px"
              >
                <a-select-option v-for="item in doseUnits" :key="item.id" :value="item.id">
                  {{ item.name }}
                </a-select-option>
              </a-select>
            </a-space>
          </a-form-item>
        </a-col>
        <a-col :span="6">
          <a-form-item label="Кратность приёма">
            <a-select
                v-model:value="form.frequencyId"
                placeholder="Спр. 'Кр-ть приема'"
                style="width: 100%"
            >
              <a-select-option v-for="item in frequencies" :key="item.id" :value="item.id">
                {{ item.name }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>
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
          <a-form-item label="Количество дней">
            <a-input-number
                :value="daysCount"
                disabled
                style="width: 100%"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-button type="primary" @click="addTreatment">Добавить</a-button>
    </a-form>

    <div v-if="(session.homeTreatments || []).length > 0" class="treatment-list">
      <div
          v-for="(t, i) in session.homeTreatments"
          :key="i"
          class="treatment-item"
      >
        {{ formatTreatment(t) }}
        <a-button type="text" danger size="small" @click="removeTreatment(i)">
          <template #icon><DeleteOutlined /></template>
        </a-button>
      </div>
    </div>
  </a-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { message } from 'ant-design-vue';
import { DeleteOutlined } from '@ant-design/icons-vue';
import dayjs from 'dayjs';
import { useDictionariesStore } from '@/stores/dictionaries';
import { useSessionStore } from '@/stores/session';
import type { HomeTreatment } from '@/types';

const dictionariesStore = useDictionariesStore();
const sessionStore = useSessionStore();

const session = computed(() => sessionStore.currentSession);

const form = ref({
  drugId: undefined as string | undefined,
  intakeRouteId: undefined as string | undefined,
  dosage: undefined as number | undefined,
  doseUnitId: undefined as string | undefined,
  frequencyId: undefined as string | undefined,
  startDate: undefined as string | undefined,
  endDate: undefined as string | undefined,
});

const drugs = computed(() => dictionariesStore.getItems('drugs'));
const doseUnits = computed(() => dictionariesStore.getItems('dose-units'));
const intakeRoutes = computed(() => dictionariesStore.getItems('intake-routes'));
const frequencies = computed(() => dictionariesStore.getItems('frequencies'));

const filterOption = (input: string, option: any) => {
  const label = option?.children?.[0]?.children ?? option?.label ?? '';
  return String(label).toLowerCase().includes(input.toLowerCase());
};

const daysCount = computed(() => {
  const s = form.value.startDate;
  const e = form.value.endDate;
  if (!s || !e) return undefined;
  return dayjs(e).diff(dayjs(s), 'day') + 1;
});

const addTreatment = () => {
  const f = form.value;
  if (!f.drugId || !f.intakeRouteId || f.dosage == null || !f.doseUnitId || !f.frequencyId || !f.startDate || !f.endDate) {
    message.warning('Заполните все поля блока «Лечение на дому».');
    return;
  }
  sessionStore.addHomeTreatment({
    drugId: f.drugId,
    intakeRouteId: f.intakeRouteId,
    dosage: f.dosage,
    doseUnitId: f.doseUnitId,
    frequencyId: f.frequencyId,
    startDate: f.startDate,
    endDate: f.endDate,
  });
  message.success('Лечение на дому добавлено');
  form.value = {
    drugId: undefined,
    intakeRouteId: undefined,
    dosage: undefined,
    doseUnitId: undefined,
    frequencyId: undefined,
    startDate: f.startDate,
    endDate: f.endDate,
  };
};

const removeTreatment = (index: number) => {
  sessionStore.removeHomeTreatment(index);
};

const getDrugName = (id: string) => drugs.value.find((d) => d.id === id)?.name ?? id;
const getIntakeRouteName = (id: string) => intakeRoutes.value.find((r) => r.id === id)?.name ?? id;
const getDoseUnitName = (id: string) => doseUnits.value.find((u) => u.id === id)?.name ?? id;

const daysBetween = (start: string, end: string) => {
  if (!start || !end) return '—';
  const a = dayjs(start);
  const b = dayjs(end);
  return b.diff(a, 'day') + 1;
};

const formatTreatment = (t: HomeTreatment) => {
  const drug = getDrugName(t.drugId);
  const route = getIntakeRouteName(t.intakeRouteId);
  const dose = t.dosage + ' ' + getDoseUnitName(t.doseUnitId);
  const freq = frequencies.value.find((f) => f.id === t.frequencyId)?.name ?? '';
  const start = t.startDate ? dayjs(t.startDate).format('DD.MM.YYYY') : '';
  const end = t.endDate ? dayjs(t.endDate).format('DD.MM.YYYY') : '';
  const days = daysBetween(t.startDate, t.endDate);
  return `${drug} ${route} ${dose} ${freq} с ${start} по ${end}. ${days} дней.`;
};
</script>

<style scoped>
.content-card {
  margin-bottom: 24px;
}
.treatment-list {
  margin-top: 16px;
}
.treatment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #fafafa;
  border-radius: 6px;
  margin-bottom: 8px;
  border: 1px solid #f0f0f0;
}
</style>