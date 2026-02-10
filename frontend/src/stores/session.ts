import { defineStore } from 'pinia';
import { ref } from 'vue';
import { sessionsApi } from '@/api/sessions';
import type { DialysisSession, PostSessionPrescription, HomeTreatment } from '@/types';

export const useSessionStore = defineStore('session', () => {
  const currentSession = ref<Partial<DialysisSession>>({
    sessionNumber: 1,
    program: 'HD',
    postSessionPrescriptions: [],
    homeTreatments: [],
  });

  const loading = ref(false);

  const updateField = <K extends keyof DialysisSession>(
    field: K,
    value: DialysisSession[K]
  ) => {
    currentSession.value[field] = value;
  };

  const addPostSessionPrescription = (prescription: PostSessionPrescription) => {
    if (!currentSession.value.postSessionPrescriptions) {
      currentSession.value.postSessionPrescriptions = [];
    }
    currentSession.value.postSessionPrescriptions.push(prescription);
  };

  const removePostSessionPrescription = (index: number) => {
    currentSession.value.postSessionPrescriptions?.splice(index, 1);
  };

  const addHomeTreatment = (treatment: HomeTreatment) => {
    if (!currentSession.value.homeTreatments) {
      currentSession.value.homeTreatments = [];
    }
    currentSession.value.homeTreatments.push(treatment);
  };

  const removeHomeTreatment = (index: number) => {
    currentSession.value.homeTreatments?.splice(index, 1);
  };

  const saveSession = async () => {
    loading.value = true;
    try {
      const saved = await sessionsApi.create(currentSession.value);
      return saved;
    } finally {
      loading.value = false;
    }
  };

  const resetSession = () => {
    currentSession.value = {
      sessionNumber: 1,
      program: 'HD',
      postSessionPrescriptions: [],
      homeTreatments: [],
    };
  };

  return {
    currentSession,
    loading,
    updateField,
    addPostSessionPrescription,
    removePostSessionPrescription,
    addHomeTreatment,
    removeHomeTreatment,
    saveSession,
    resetSession,
  };
});
