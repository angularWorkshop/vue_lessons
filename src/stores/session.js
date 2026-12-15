import { defineStore } from 'pinia';

// TODO: the screens need to know whether someone is signed in, to sign in through the API
// (with a pending flag and an error message) and to sign out, forgetting the progress.
export const useSessionStore = defineStore('session', {
  state: () => ({
    user: null,
    pending: false,
    error: null,
  }),
});
