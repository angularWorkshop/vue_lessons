import { computed, ref } from 'vue';
import type { Ref } from 'vue';

export type CollectionStatus = 'idle' | 'loading' | 'success' | 'error';

export function useCollection<T extends { id: string }>(loader: () => Promise<T[]>) {
  const items = ref([]) as Ref<T[]>;
  const status = ref<CollectionStatus>('idle');
  const error = ref<string | null>(null);
  const count = computed(() => items.value.length);

  async function load(): Promise<void> {
    status.value = 'loading';
    error.value = null;
    try {
      items.value = await loader();
      status.value = 'success';
    } catch (reason) {
      error.value = reason instanceof Error ? reason.message : 'Unknown error';
      status.value = 'error';
    }
  }

  function findById(id: string): T | undefined {
    return items.value.find((item) => item.id === id);
  }

  function remove(id: string): void {
    items.value = items.value.filter((item) => item.id !== id);
  }

  return { items, status, error, count, load, findById, remove };
}
