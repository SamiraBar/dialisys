<template>
  <a-card class="content-card footer-card">
    <a-row :gutter="16" align="middle">
      <a-col :span="6">
        <a-space>
          <a-button @click="setCurrentDate">Текущая дата</a-button>
          <a-date-picker
              v-model:value="signedAtDate"
              show-time
              format="DD.MM.YYYY HH:mm"
              value-format="YYYY-MM-DDTHH:mm:ss"
              style="width: 180px"
              placeholder="DD.MM.YYYY HH:MM"
          />
        </a-space>
      </a-col>
      <a-col :span="6">
        <a-form-item label="ФИО лечащего врача" :label-col="{ span: 24 }">
          <a-input v-model:value="session.physicianName" placeholder="ФИО лечащего врача" />
        </a-form-item>
      </a-col>
      <a-col :span="6">
        <a-form-item label="Должность" :label-col="{ span: 24 }">
          <a-input v-model:value="session.physicianPosition" placeholder="Должность" />
        </a-form-item>
      </a-col>
      <a-col :span="6">
        <a-button
            type="primary"
            size="large"
            :loading="sessionStore.loading"
            @click="handleSave"
        >
          Сохранить назначения
        </a-button>
      </a-col>
    </a-row>
  </a-card>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import dayjs from 'dayjs';
import { useSessionStore } from '@/stores/session';

const emit = defineEmits<{
  (e: 'save'): void;
}>();

const sessionStore = useSessionStore();
const session = computed(() => sessionStore.currentSession);

const signedAtDate = ref<string | undefined>();

watch(
    () => session.value.signedAt,
    (v) => { signedAtDate.value = v; },
    { immediate: true }
);

watch(signedAtDate, (v) => {
  sessionStore.updateField('signedAt', v);
});

const setCurrentDate = () => {
  const now = dayjs().format('YYYY-MM-DDTHH:mm:ss');
  signedAtDate.value = now;
  sessionStore.updateField('signedAt', now);
};

const handleSave = () => {
  emit('save');
};
</script>

<style scoped>
.content-card {
  margin-bottom: 24px;
}
.footer-card {
  margin-bottom: 48px;
}
</style>