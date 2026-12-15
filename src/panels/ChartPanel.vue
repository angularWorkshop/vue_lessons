<script setup>
import { sales } from '../sales.js';

const max = Math.max(...sales.map((item) => item.orders));
</script>

<template>
  <ul class="chart">
    <li v-for="item in sales" :key="item.month" class="bar">
      <span class="label">{{ item.month }}</span>
      <span class="fill" :style="{ width: `${(item.orders / max) * 100}%` }">{{ item.orders }}</span>
    </li>
  </ul>
</template>

<style scoped>
.chart {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.bar {
  display: grid;
  grid-template-columns: 40px 1fr;
  align-items: center;
  gap: 8px;
}

.fill {
  padding: 4px 8px;
  border-radius: 8px;
  background: #2563eb;
  color: white;
}
</style>
