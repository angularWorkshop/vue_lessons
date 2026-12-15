<script setup>
import { ref } from 'vue';

const period = ref('week');
</script>

<template>
<header class="stack reports-header">
  <h1>Reports</h1>
  <label class="row">
    Period
    <select v-model="period" class="period">
      <option value="week">Week</option>
      <option value="month">Month</option>
      <option value="year">Year</option>
    </select>
  </label>
  <nav class="row tabs">
    <RouterLink to="/reports/summary">Summary</RouterLink>
    <RouterLink to="/reports/detail">Detail</RouterLink>
  </nav>
</header>
</template>

<style scoped>
select {
  font: inherit;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
}

.tabs a {
  padding: 8px 12px;
  border-radius: 10px;
  text-decoration: none;
}

.tabs a.router-link-exact-active {
  background: #2563eb;
  color: white;
}
</style>
