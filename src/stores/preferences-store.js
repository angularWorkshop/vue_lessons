import { defineStore } from 'pinia';

// TODO: theme and density are passed through props from App.vue right now.
// Keep them here together with the rules for changing them, so any component can use them directly.
export const usePreferencesStore = defineStore('preferences', {
  state: () => ({
    theme: 'light',
    density: 'comfortable',
  }),
});
