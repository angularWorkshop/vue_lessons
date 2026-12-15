import { computed, ref } from 'vue';

export type CollectionStatus = any;

// TODO: make the composable generic, so every collection keeps the type of its items,
// and track the loading status and the error message.
export function useCollection(loader: () => Promise<any[]>) {
  const items = ref<any[]>([]);
  const status = ref<any>('idle');
  const error = ref<any>(null);
  const count = computed(() => items.value.length);

  async function load() {
    items.value = await loader();
  }

  function findById(id: any): any {
    // TODO: return the item with this id or undefined.
  }

  function remove(id: any) {
    // TODO: remove the item with this id.
  }

  return { items, status, error, count, load, findById, remove };
}
