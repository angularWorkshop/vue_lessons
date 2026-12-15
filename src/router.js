import { createRouter, createWebHistory } from 'vue-router';
import FiltersView from './FiltersView.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: FiltersView },
  ],
});
