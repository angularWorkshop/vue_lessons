import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    profile: null,
  }),
  getters: {
    isLoggedIn: (state) => state.profile !== null,
    displayName: (state) => (state.profile ? state.profile.name : 'Guest'),
  },
  actions: {
    loginAs(name) {
      const cleanName = name.trim();
      if (cleanName === '') {
        return;
      }
      this.profile = { name: cleanName };
    },
    logout() {
      this.profile = null;
    },
  },
});
