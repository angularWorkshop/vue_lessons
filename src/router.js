import { createRouter, createWebHistory } from 'vue-router';
import { useSessionStore } from './stores/session.js';
import LoginView from './views/LoginView.vue';
import CoursesView from './views/CoursesView.vue';
import CourseView from './views/CourseView.vue';

// TODO: a guest only needs the sign-in page to start; the other pages can wait until they are opened.
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/courses' },
    { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
    { path: '/courses', name: 'courses', component: CoursesView, meta: { requiresAuth: true } },
    { path: '/courses/:id', name: 'course', component: CourseView, meta: { requiresAuth: true } },
    { path: '/:pathMatch(.*)*', redirect: '/courses' },
  ],
});

router.beforeEach((to) => {
  const session = useSessionStore();
  if (to.meta.requiresAuth && !session.isSignedIn) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  if (to.meta.guestOnly && session.isSignedIn) {
    return { name: 'courses' };
  }
  return true;
});
