import { computed, ref } from 'vue';

const query = ref('');

export function useDirectoryFilter(items) {
  // TODO: show only the items whose title contains the query.
  const visibleItems = computed(() => items);

  function updateQuery(value) {
    query.value = value;
  }

  return {
    query,
    visibleItems,
    updateQuery,
  };
}
