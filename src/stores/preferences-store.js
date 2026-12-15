import { defineStore } from 'pinia';

const DENSITIES = ['comfortable', 'compact'];

export const usePreferencesStore = defineStore('preferences', {
  state: () => ({
    theme: 'light',
    density: 'comfortable',
  }),
  getters: {
    isDark: (state) => state.theme === 'dark',
    panelClass: (state) => `theme-${state.theme} density-${state.density}`,
  },
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
    },
    setDensity(value) {
      if (!DENSITIES.includes(value)) {
        return;
      }
      this.density = value;
    },
    reset() {
      this.theme = 'light';
      this.density = 'comfortable';
    },
  },
});
