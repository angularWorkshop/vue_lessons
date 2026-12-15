import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './HomeView.vue';
import LoginView from './LoginView.vue';
import AdminView from './AdminView.vue';
import ReportsView from './ReportsView.vue';
import { authState } from './auth.js';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/login', component: LoginView },
    { path: '/admin', component: AdminView, meta: { requiresAuth: true } },
    { path: '/admin/reports', component: ReportsView, meta: { requiresAuth: true } },
  ],
});

router.beforeEach(to => {
  if (to.meta.requiresAuth && !authState.isLoggedIn) {
    return { path: '/login', query: { redirect: to.fullPath } };
  }
  return true;
});
