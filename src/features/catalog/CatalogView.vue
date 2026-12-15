<script setup>
import { formatPrice } from '../../shared/money.js';
import { useCart } from '../cart/index.js';
import { useCatalog } from './useCatalog.js';

const { query, visible, isEmpty } = useCatalog();
const { add } = useCart();
</script>

<template>
  <section class="catalog">
    <input v-model="query" class="search" placeholder="Search products" />
    <p v-if="isEmpty" class="empty">Nothing found</p>
    <ul v-else class="products">
      <li v-for="product in visible" :key="product.id" class="product">
        <span class="title">{{ product.title }}</span>
        <span class="price">{{ formatPrice(product.price) }}</span>
        <button type="button" class="add" @click="add(product)">Add to cart</button>
      </li>
    </ul>
  </section>
</template>
