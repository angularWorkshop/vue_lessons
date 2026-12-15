import { computed, ref } from 'vue';

export function useCatalog(items, pageSize = 3) {
  const query = ref('');
  const page = ref(1);

  const filtered = computed(() => {
    const text = query.value.trim().toLowerCase();
    if (!text) return items;
    return items.filter((item) => item.title.toLowerCase().includes(text));
  });

  const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)));

  const pageItems = computed(() => {
    const start = (page.value - 1) * pageSize;
    return filtered.value.slice(start, start + pageSize);
  });

  function setQuery(value) {
    query.value = value;
    page.value = 1;
  }

  function next() {
    if (page.value < totalPages.value) page.value += 1;
  }

  function prev() {
    if (page.value > 1) page.value -= 1;
  }

  return { query, page, filtered, totalPages, pageItems, setQuery, next, prev };
}
