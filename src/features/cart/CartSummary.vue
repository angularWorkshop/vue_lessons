<script setup>
import { formatPrice } from '../../shared/money.js';
import { useCart } from './useCart.js';

const { count, total } = useCart();
</script>

<template>
  <p class="cart-summary">Cart: {{ count }} · {{ formatPrice(total) }}</p>
</template>
