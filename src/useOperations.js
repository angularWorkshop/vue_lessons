import { reactive } from 'vue';
import { fetchOperations } from './operations-api.js';

// TODO: the screen can't tell loading, error and empty apart,
// and a slow old answer can overwrite the answer to a newer query.
export function useOperations() {
  const state = reactive({
    loading: false,
    error: null,
    items: [],
  });

  async function load(query) {
    state.items = await fetchOperations(query);
  }

  return {
    state,
    load,
  };
}
