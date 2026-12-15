import { createRouter, createWebHistory } from 'vue-router';
import ReportsLayout from './ReportsLayout.vue';
import SummaryPage from './SummaryPage.vue';
import DetailPage from './DetailPage.vue';
import NotFoundPage from './NotFoundPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/reports' },
    {
      path: '/reports',
      component: ReportsLayout,
      children: [
        { path: '', component: SummaryPage },
        { path: 'summary', redirect: '/reports' },
        { path: 'detail', component: DetailPage },
      ],
    },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
});
