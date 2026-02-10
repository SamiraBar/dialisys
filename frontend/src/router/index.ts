import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'SessionForm',
      component: () => import('@/views/SessionForm.vue'),
    },
  ],
});

export default router;
