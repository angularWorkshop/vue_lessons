import { ref } from 'vue';
import { logger } from './logger.js';

const appError = ref(null);

export function useAppError() {
  return appError;
}

export function resetAppError() {
  appError.value = null;
}

export function installMonitoring(app, router) {
  app.config.errorHandler = (error, instance, info) => {
    logger.error('Component error', {
      component: instance?.$options.__name ?? 'unknown',
      info,
      message: error.message,
    });
    appError.value = 'Something went wrong. Reload the page.';
  };

  router.onError((error, to) => {
    logger.error('Navigation failed', { to: to.fullPath, message: error.message });
    appError.value = 'Could not open the page. Check the connection and try again.';
  });
}
