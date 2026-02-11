<template>
  <a-card title="Рекомендации" class="content-card">
    <a-form layout="vertical">
      <a-form-item label="Текст рекомендации пациенту">
        <a-textarea
            v-model:value="session.recommendationText"
            :rows="4"
            placeholder="Текст рекомендации пациенту"
        />
      </a-form-item>
      <a-form-item label="Рекомендации лечащего врача пациенту">
        <a-textarea
            v-model:value="session.physicianRecommendation"
            :rows="4"
            placeholder="Рекомендации лечащего врача пациенту"
        />
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useSessionStore } from '@/stores/session';

const sessionStore = useSessionStore();
const session = computed(() => sessionStore.currentSession);
</script>

<style scoped>
.content-card {
  margin-bottom: 24px;
}
</style>