<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { operations } from './operations.js';

const route = useRoute();
const router = useRouter();

const filters = [
  { label: 'All', status: '' },
  { label: 'Open', status: 'open' },
  { label: 'Done', status: 'done' },
];

const activeStatus = computed(() => route.query.status ?? '');

const visibleOperations = computed(() => {
  if (!activeStatus.value) {
    return operations;
  }
  return operations.filter((operation) => operation.status === activeStatus.value);
});

function filterTarget(status) {
  return status ? { path: '/', query: { status } } : { path: '/' };
}

function openEditor(id) {
  router.push(`/editor/${id}`);
}
</script>

<template>
<section class="stack">
  <nav class="row">
    <RouterLink
      v-for="filter in filters"
      :key="filter.label"
      :to="filterTarget(filter.status)"
      class="filter"
      :class="{ active: activeStatus === filter.status }"
    >
      {{ filter.label }}
    </RouterLink>
  </nav>
  <p class="count">Shown: {{ visibleOperations.length }}</p>
  <ul>
    <li v-for="operation in visibleOperations" :key="operation.id" class="queue-item row">
      <span class="title">{{ operation.title }}</span>
      <span class="status">{{ operation.status }}</span>
      <button type="button" @click="openEditor(operation.id)">Open editor</button>
    </li>
  </ul>
</section>
</template>

<style scoped>
:global(body) {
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
