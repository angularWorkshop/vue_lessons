import { defineStore } from 'pinia';
import { usePermissionsStore } from './permissions-store.js';

export const ROLES = ['viewer', 'editor', 'admin'];

export const useAuthStore = defineStore('auth', {
  state: () => ({
    role: 'viewer',
  }),
  actions: {
    promote() {
      const next = ROLES.indexOf(this.role) + 1;
      this.role = ROLES[Math.min(next, ROLES.length - 1)];
      usePermissionsStore().syncFrom(this.role);
    },
    reset() {
      this.role = 'viewer';
    },
  },
});
