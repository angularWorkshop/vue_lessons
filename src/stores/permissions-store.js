import { defineStore } from 'pinia';
import { ROLES, useAuthStore } from './auth-store.js';

const EDIT_FROM = ROLES.indexOf('editor');

export const usePermissionsStore = defineStore('permissions', {
  getters: {
    canEdit() {
      return ROLES.indexOf(useAuthStore().role) >= EDIT_FROM;
    },
    summary() {
      return this.canEdit ? 'can edit' : 'read only';
    },
  },
});
