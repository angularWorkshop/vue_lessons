import { defineStore } from 'pinia';
import { useFiltersStore } from './filters-store.js';
import { useSelectionStore } from './selection-store.js';

export const usePermissionsStore = defineStore('permissions', {
  state: () => ({
    deniedAttempts: 0,
  }),
  getters: {
    canEdit() {
      const filters = useFiltersStore();
      const selection = useSelectionStore();
      return selection.selectedId !== null && filters.level === 'advanced';
    },
    reason() {
      const filters = useFiltersStore();
      const selection = useSelectionStore();
      if (selection.selectedId === null) {
        return 'Select an item first';
      }
      if (filters.level !== 'advanced') {
        return 'Switch to advanced mode';
      }
      return 'Ready to edit';
    },
  },
  actions: {
    tryEdit() {
      if (!this.canEdit) {
        this.deniedAttempts += 1;
        return false;
      }
      return true;
    },
  },
});
