import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './HomeView.vue';
import LoginView from './LoginView.vue';
import AdminView from './AdminView.vue';
import ReportsView from './ReportsView.vue';

// TODO: the admin pages are open to everyone.
// Mark them as private and send a guest to the login page, remembering where they were going.
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/login', component: LoginView },
    { path: '/admin', component: AdminView },
    { path: '/admin/reports', component: ReportsView },
  ],
});
