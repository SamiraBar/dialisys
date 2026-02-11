<template>
  <div class="page-container">
    <SessionParameters
        @open-dictionary="openDictionaryModal"
        @formulate="handleFormulateSession"
    />

    <PostSessionPrescriptions @open-dictionary="openDictionaryModal" />

    <HomeTreatments @open-dictionary="openDictionaryModal" />

    <Recommendations />

    <SessionFooter @save="handleSave" />

    <DictionaryModal
        v-model:visible="dictionaryModal.visible"
        :dictionary-name="dictionaryModal.name"
        :title="dictionaryModal.title"
        :category="dictionaryModal.category"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { useDictionariesStore } from '@/stores/dictionaries';
import { useSessionStore } from '@/stores/session';
import DictionaryModal from '@/components/dictionaries/DictionaryModal.vue';
import SessionParameters from '@/components/session/SessionParameters.vue';
import type { DictionaryName } from '@/types';
import PostSessionPrescriptions from "@/components/session/PostSessionPrescriptions.vue";
import HomeTreatments from "@/components/session/HomeTreatments.vue";
import Recommendations from "@/components/session/Recommendations.vue";
import SessionFooter from "@/components/session/SessionFooter.vue";

const dictionariesStore = useDictionariesStore();
const sessionStore = useSessionStore();

const dictionaryModal = ref({
  visible: false,
  name: '' as DictionaryName,
  title: '',
  category: false,
});

const openDictionaryModal = (payload: { name: DictionaryName; title: string; category?: boolean }) => {
  dictionaryModal.value = {
    visible: true,
    name: payload.name,
    title: payload.title,
    category: payload.category || false,
  };
};

const handleFormulateSession = () => {
  message.success('Сеанс сформирован');
};

const handleSave = async () => {
  try {
    await sessionStore.saveSession();
    message.success('Назначения успешно сохранены');
    sessionStore.resetSession();
  } catch (error) {
    message.error('Ошибка при сохранении назначений');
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
.page-container {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}
</style>