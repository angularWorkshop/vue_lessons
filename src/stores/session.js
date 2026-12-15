import { defineStore } from 'pinia';
import { login } from '../api.js';
import { useProgressStore } from './progress.js';

// TODO: sign-in attempts should leave a trace in the log: who signed in, who failed and why.
export const useSessionStore = defineStore('session', {
  state: () => ({
    user: null,
    pending: false,
    error: null,
  }),
  getters: {
    isSignedIn: (state) => state.user !== null,
  },
  actions: {
    async login(email, password) {
      this.pending = true;
      this.error = null;
      try {
        this.user = await login(email.trim(), password);
      } catch {
        this.user = null;
        this.error = 'Wrong email or password';
      } finally {
        this.pending = false;
      }
    },
    logout() {
      this.user = null;
      this.error = null;
      useProgressStore().$reset();
    },
  },
});
