import { defineStore } from 'pinia';

export const STORAGE_KEY = 'ui-preferences';

const DENSITIES = ['comfortable', 'compact'];

export const useUiStore = defineStore('ui', {
  state: () => ({
    theme: 'light',
    density: 'comfortable',
  }),
  getters: {
    screenClass: (state) => `theme-${state.theme} density-${state.density}`,
  },
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
    },
    setDensity(value) {
      if (DENSITIES.includes(value)) this.density = value;
    },
    reset() {
      this.theme = 'light';
      this.density = 'comfortable';
    },
    restore() {
      // TODO: read the saved preferences; anything broken or unknown keeps the default.
    },
  },
});

export function persistUi(store) {
  // TODO: save theme and density after every change of the store.
}
