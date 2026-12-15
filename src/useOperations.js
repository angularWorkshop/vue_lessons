import { reactive } from 'vue';
import { fetchOperations } from './operations-api.js';

export function useOperations() {
  const state = reactive({
    loading: true,
    error: null,
    items: [],
  });
  let lastRequest = 0;

  async function load(query) {
    const requestNumber = ++lastRequest;
    state.loading = true;
    state.error = null;
    try {
      const items = await fetchOperations(query);
      if (requestNumber !== lastRequest) return;
      state.items = items;
    } catch (error) {
      if (requestNumber !== lastRequest) return;
      state.error = error.message;
      state.items = [];
    } finally {
      if (requestNumber === lastRequest) {
        state.loading = false;
      }
    }
  }

  return {
    state,
    load,
  };
}
