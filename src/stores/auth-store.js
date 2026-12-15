import { defineStore } from 'pinia';

export const ROLES = ['viewer', 'editor', 'admin'];

export const useAuthStore = defineStore('auth', {
  state: () => ({
    role: 'viewer',
  }),
  actions: {
    promote() {
      const next = ROLES.indexOf(this.role) + 1;
      this.role = ROLES[Math.min(next, ROLES.length - 1)];
    },
    reset() {
      this.role = 'viewer';
    },
  },
});
