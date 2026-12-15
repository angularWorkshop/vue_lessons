import { computed, ref } from 'vue';

const items = ref([]);

export function useCart() {
  const count = computed(() => items.value.length);
  const total = computed(() => items.value.reduce((sum, item) => sum + item.price, 0));

  function add(product) {
    items.value.push({ id: product.id, title: product.title, price: product.price });
  }

  return { items, count, total, add };
}

export function resetCart() {
  items.value = [];
}
