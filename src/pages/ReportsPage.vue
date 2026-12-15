<script setup>
import { computed } from 'vue';
import { sales } from '../sales.js';
import ChartPanel from '../panels/ChartPanel.vue';

// TODO: the chart is heavy. Show it only on demand, load its code at that moment,
// and use PanelLoading and PanelError from ../panels while it loads or if it fails.
const total = computed(() => sales.reduce((sum, item) => sum + item.orders, 0));
</script>

<template>
  <h2>Reports</h2>
  <p class="summary">Total: {{ total }} orders</p>
  <ChartPanel />
</template>
