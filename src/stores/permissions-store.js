import { defineStore } from 'pinia';
import { ROLES } from './auth-store.js';

const EDIT_FROM = ROLES.indexOf('editor');

export const usePermissionsStore = defineStore('permissions', {
  state: () => ({
    summary: 'read only',
  }),
  actions: {
    syncFrom(role) {
      this.summary = ROLES.indexOf(role) >= EDIT_FROM ? 'can edit' : 'read only';
    },
  },
});
