import { defineStore } from 'pinia';

// TODO: the screen and the badge need to know whether someone is signed in and what name to show,
// and the buttons need a way to sign in and out. Describe that here, not in the components.
export const useAuthStore = defineStore('auth', {
  state: () => ({
    profile: null,
  }),
  getters: {},
  actions: {},
});
