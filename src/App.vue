<script setup>
import { CartSummary } from './features/cart/index.js';
import { CatalogView } from './features/catalog/index.js';
</script>

<template>
  <main class="shop">
    <header class="shop-header">
      <h1>Shop</h1>
      <CartSummary />
    </header>
    <CatalogView />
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
