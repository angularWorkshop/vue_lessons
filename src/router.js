import { createRouter, createWebHistory } from 'vue-router';
import SummaryPage from './SummaryPage.vue';
import DetailPage from './DetailPage.vue';
import NotFoundPage from './NotFoundPage.vue';

// TODO: every report page draws its own header, so the chosen period resets on each move.
// Move the header into ReportsLayout.vue and make the reports pages its children.
// Old bookmarks to /reports/summary must keep working.
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/reports' },
    { path: '/reports', component: SummaryPage },
    { path: '/reports/summary', component: SummaryPage },
    { path: '/reports/detail', component: DetailPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
});
