<script setup>
import { computed, defineAsyncComponent, ref } from 'vue';
import { sales } from '../sales.js';
import PanelLoading from '../panels/PanelLoading.vue';
import PanelError from '../panels/PanelError.vue';

const ChartPanel = defineAsyncComponent({
  loader: () => import('../panels/ChartPanel.vue'),
  loadingComponent: PanelLoading,
  errorComponent: PanelError,
  delay: 0,
});

const showChart = ref(false);
const total = computed(() => sales.reduce((sum, item) => sum + item.orders, 0));

function toggleChart() {
  showChart.value = !showChart.value;
}
</script>

<template>
  <h2>Reports</h2>
  <p class="summary">Total: {{ total }} orders</p>
  <button type="button" class="toggle-chart" @click="toggleChart">
    {{ showChart ? 'Hide chart' : 'Show chart' }}
  </button>
  <ChartPanel v-if="showChart" />
</template>
