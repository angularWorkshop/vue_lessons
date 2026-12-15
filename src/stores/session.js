import { defineStore } from 'pinia';
import { login } from '../api.js';
import { logger } from '../logger.js';
import { useProgressStore } from './progress.js';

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
        logger.info('Signed in', { email: this.user.email });
      } catch (error) {
        this.user = null;
        this.error = 'Wrong email or password';
        logger.warn('Sign-in failed', { email: email.trim(), reason: error.message });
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
