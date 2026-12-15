import { createRouter, createWebHistory } from 'vue-router';
import LoginView from './views/LoginView.vue';
import CoursesView from './views/CoursesView.vue';

// TODO: courses are for signed-in users only, and a signed-in user has nothing to do on /login.
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/courses' },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/courses', name: 'courses', component: CoursesView },
    { path: '/courses/:id', name: 'course', component: () => import('./views/CourseView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/courses' },
  ],
});
