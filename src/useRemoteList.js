import { reactive } from 'vue';

// TODO: the list is never requested and the screen can't tell loading, error and empty apart.
// The composable should start the request when the component mounts and keep every state up to date.
export function useRemoteList(loader) {
  const state = reactive({
    isLoading: false,
    error: null,
    items: [],
  });

  async function load() {
    state.items = await loader();
  }

  return {
    state,
    load,
  };
}
