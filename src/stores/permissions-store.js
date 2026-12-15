import { defineStore } from 'pinia';

// TODO: editing is allowed only for a selected item in advanced mode. Work it out from the filters
// and selection stores instead of keeping a separate flag, tell the user why editing is locked
// and count attempts to edit while it is locked.
export const usePermissionsStore = defineStore('permissions', {
  state: () => ({
    canEdit: false,
    deniedAttempts: 0,
  }),
});
