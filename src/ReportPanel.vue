<script setup>
import { fetchReport } from './api.js';

const props = defineProps({
  reportId: { type: String, required: true },
});

const report = await fetchReport(props.reportId);
</script>

<template>
  <article class="report-panel stack">
    <h2>{{ report.title }}</h2>
    <ul>
      <li v-for="item in report.items" :key="item" class="report-item">{{ item }}</li>
    </ul>
  </article>
</template>
