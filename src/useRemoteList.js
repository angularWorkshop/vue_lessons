import { onMounted, reactive } from 'vue';

export function useRemoteList(loader) {
  const state = reactive({
    isLoading: true,
    error: null,
    items: [],
  });

  async function load() {
    state.isLoading = true;
    state.error = null;
    try {
      state.items = await loader();
    } catch (error) {
      state.error = error.message;
      state.items = [];
    } finally {
      state.isLoading = false;
    }
  }

  onMounted(load);

  return {
    state,
    load,
  };
}
