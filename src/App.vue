<script setup>
import { productCardSeed } from './product-card-state.js';

// TODO: the buttons change these values, but the screen keeps showing the first ones.
// Make quantity and productState reactive so the card follows every click.
let quantity = productCardSeed.quantity;
const productState = {
  badgeLabel: productCardSeed.badgeLabel,
  title: productCardSeed.title,
  basePrice: productCardSeed.basePrice,
  discountPercent: productCardSeed.discountPercent,
  inStock: productCardSeed.inStock,
};

function decrease() {
  if (quantity > 1) {
    quantity -= 1;
  }
}

function increase() {
  quantity += 1;
}

function toggleStock() {
  productState.inStock = !productState.inStock;
}
</script>

<template>
  <article class="product-card">
    <p class="badge">{{ productState.badgeLabel }}</p>
    <h1>{{ productState.title }}</h1>
    <p>Цена: {{ productState.basePrice }} ₽</p>
    <p>Скидка: {{ productState.discountPercent }}%</p>
    <p>Количество: {{ quantity }}</p>
    <p>В наличии: {{ productState.inStock ? 'да' : 'нет' }}</p>
    <p>Итог: {{ productState.basePrice * quantity * (1 - productState.discountPercent / 100) }} ₽</p>
    <div class="actions">
      <button type="button" @click="decrease">−</button>
      <button type="button" @click="increase">+</button>
      <button type="button" @click="toggleStock">Сменить наличие</button>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: center;
  background: linear-gradient(180deg, #ecfdf5 0%, #ffffff 100%);
  color: #123524;
  font-family: Arial, sans-serif;
  border: 1px solid #bbf7d0;
}

.badge {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #42b883;
}

h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
}

p {
  margin: 0;
  font-size: 18px;
}

.actions {
  display: flex;
  gap: 8px;
}

button {
  min-width: 44px;
  padding: 10px 16px;
  border: 1px solid #42b883;
  border-radius: 999px;
  background: #ffffff;
  color: #123524;
  font-size: 16px;
  font-weight: 700;
}
</style>
