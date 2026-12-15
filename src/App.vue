<script setup>
import { computed, ref } from 'vue';
import { products } from './features/catalog/products.js';
import { useCart } from './features/cart/useCart.js';
import { formatPrice } from './shared/money.js';

// TODO: App.vue does everything itself, so every keystroke re-renders the whole screen.
// Move the catalog into its feature and keep only the layout here.
const query = ref('');
const { count, total, add } = useCart();

const visible = computed(() => {
  const text = query.value.trim().toLowerCase();
  if (!text) {
    return products;
  }
  return products.filter((product) => product.title.toLowerCase().includes(text));
});
</script>

<template>
  <main class="shop">
    <header class="shop-header">
      <h1>Shop</h1>
      <p class="cart-summary">Cart: {{ count }} · {{ formatPrice(total) }}</p>
    </header>
    <section class="catalog">
      <input v-model="query" class="search" placeholder="Search products" />
      <p v-if="visible.length === 0" class="empty">Nothing found</p>
      <ul v-else class="products">
        <li v-for="product in visible" :key="product.id" class="product">
          <span class="title">{{ product.title }}</span>
          <span class="price">{{ formatPrice(product.price) }}</span>
          <button type="button" class="add" @click="add(product)">Add to cart</button>
        </li>
      </ul>
    </section>
  </main>
</template>

<style>
body {
  margin: 0;
  background: #f8fafc;
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.shop {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 16px;
}

.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.shop-header h1 {
  margin: 0;
}

.cart-summary {
  margin: 0;
  font-weight: bold;
}

.catalog {
  display: grid;
  gap: 12px;
}

.search {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
  font: inherit;
}

.products {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.product {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: white;
  border: 1px solid #dbeafe;
}

.add {
  border: 0;
  border-radius: 10px;
  padding: 8px 12px;
  background: #2563eb;
  color: white;
  font: inherit;
  cursor: pointer;
}

.empty {
  color: #64748b;
}
</style>
