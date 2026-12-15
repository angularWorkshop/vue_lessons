import { computed, ref } from 'vue';
import { products } from './products.js';

export function useCatalog() {
  const query = ref('');

  const visible = computed(() => {
    const text = query.value.trim().toLowerCase();
    if (!text) {
      return products;
    }
    return products.filter((product) => product.title.toLowerCase().includes(text));
  });

  const isEmpty = computed(() => visible.value.length === 0);

  return { query, visible, isEmpty };
}
