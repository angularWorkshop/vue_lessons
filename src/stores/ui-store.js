import { defineStore } from 'pinia';

export const STORAGE_KEY = 'ui-preferences';

const THEMES = ['light', 'dark'];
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
      let saved;
      try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      } catch {
        return;
      }
      if (!saved || typeof saved !== 'object') return;
      if (THEMES.includes(saved.theme)) this.theme = saved.theme;
      if (DENSITIES.includes(saved.density)) this.density = saved.density;
    },
  },
});

export function persistUi(store) {
  store.$subscribe(
    (mutation, state) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: state.theme, density: state.density }));
    },
    { flush: 'sync' },
  );
}
