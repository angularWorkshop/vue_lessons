import { createRouter, createWebHistory } from 'vue-router';
import DashboardLayout from './DashboardLayout.vue';
import OverviewPage from './OverviewPage.vue';
import SettingsPage from './SettingsPage.vue';
import NotFoundPage from './NotFoundPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    // TODO: /dashboard shows the dashboard layout with the overview inside it,
    // /dashboard/settings shows the same layout with the settings inside it,
    // any other address shows the "not found" page.
  ],
});
