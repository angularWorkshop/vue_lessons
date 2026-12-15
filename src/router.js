import { createMemoryHistory, createRouter } from 'vue-router';
import HomePage from './pages/HomePage.vue';
import ReportsPage from './pages/ReportsPage.vue';
import SettingsPage from './pages/SettingsPage.vue';
import NotFoundPage from './pages/NotFoundPage.vue';

// TODO: only Home should be in the startup bundle; the other pages should load when they are opened.
export const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/reports', name: 'reports', component: ReportsPage },
    { path: '/settings', name: 'settings', component: SettingsPage },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
  ],
});
