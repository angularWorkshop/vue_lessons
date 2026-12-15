import { createRouter, createWebHistory } from 'vue-router';
import UserEditor from './views/UserEditor.vue';
import UserList from './views/UserList.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/users' },
    { path: '/users', component: UserList },
    { path: '/users/:id', component: UserEditor },
  ],
});
