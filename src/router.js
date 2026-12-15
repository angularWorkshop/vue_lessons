import { createRouter, createWebHistory } from 'vue-router';
import DashboardLayout from './DashboardLayout.vue';
import OverviewPage from './OverviewPage.vue';
import SettingsPage from './SettingsPage.vue';
import NotFoundPage from './NotFoundPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    {
      path: '/dashboard',
      component: DashboardLayout,
      children: [
        { path: '', component: OverviewPage },
        { path: 'settings', component: SettingsPage },
      ],
    },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
});
