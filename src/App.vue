<script setup lang="ts">
import { computed, ref } from 'vue';
import DataTable from './DataTable.vue';
import type { Column, Row } from './types';

const columns: Column[] = [
  { key: 'name', label: 'Name' },
  { key: 'level', label: 'Level' },
  { key: 'score', label: 'Score', align: 'right', format: (row) => `${row.score} pts` },
];

const rows: Row[] = [
  { id: 'u1', name: 'Nina', level: 'beginner', score: 42 },
  { id: 'u2', name: 'Oleg', level: 'advanced', score: 87 },
  { id: 'u3', name: 'Anna', level: 'advanced', score: 15 },
];

const sortKey = ref<keyof Row | null>(null);

const sortedRows = computed(() => {
  const key = sortKey.value;
  if (!key) return rows;
  return [...rows].sort((a, b) => String(a[key]).localeCompare(String(b[key]), 'en', { numeric: true }));
});
</script>

<template>
  <main class="screen">
    <section class="panel stack">
      <DataTable :columns="columns" :rows="sortedRows" @sort="sortKey = $event" />
      <p class="sorted-by">Sorted by: {{ sortKey ?? 'none' }}</p>
    </section>
  </main>
</template>

<style scoped>:global(body) {
  margin: 0;
}

.screen {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 16px;
  align-content: start;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.panel {
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
}

.stack {
  display: grid;
  gap: 12px;
}

.row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

button,
input,
select {
  font: inherit;
}

button {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

button[disabled] {
  opacity: 0.55;
  cursor: not-allowed;
}

input,
select {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}

ul {
  margin: 0;
  padding-left: 20px;
}
</style>