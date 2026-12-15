import { ref } from 'vue';

const appError = ref(null);

export function useAppError() {
  return appError;
}

export function resetAppError() {
  appError.value = null;
}

// TODO: errors in components and failed page loads disappear silently right now.
// Log them and tell the user something went wrong.
export function installMonitoring(app, router) {}
