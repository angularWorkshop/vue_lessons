<script setup>
import { computed, ref } from 'vue';
import ReportTable from './ReportTable.vue';

const columns = [
  { key: 'title', label: 'Check' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: '' },
];

const rows = ref([
  { id: 'r1', title: 'Checkout', owner: 'Anna', status: 'ok' },
  { id: 'r2', title: 'Payments', owner: 'Igor', status: 'fail' },
  { id: 'r3', title: 'Search', owner: 'Mira', status: 'slow' },
]);

const onlyProblems = ref(false);
const lastRetried = ref('');

const visibleRows = computed(() =>
  onlyProblems.value ? rows.value.filter((row) => row.status !== 'ok') : rows.value,
);

function retry(id) {
  const row = rows.value.find((item) => item.id === id);
  row.status = 'ok';
  lastRetried.value = row.title;
}
</script>

<template>
  <main class="screen">
    <label class="row">
      <input v-model="onlyProblems" class="only-problems" type="checkbox" />
      Only problems
    </label>

    <ReportTable :columns="columns" :rows="visibleRows">
      <template #cell-title="{ row, value }">
        <strong>{{ value }}</strong>
        <small class="owner">{{ row.owner }}</small>
      </template>

      <template #cell-status="{ value }">
        <span class="status" :class="`status-${value}`">{{ value.toUpperCase() }}</span>
      </template>

      <template #cell-actions="{ row }">
        <button v-if="row.status !== 'ok'" class="retry" type="button" @click="retry(row.id)">
          Retry
        </button>
      </template>

      <template #empty>All checks pass</template>
    </ReportTable>

    <p v-if="lastRetried" class="log">Retried {{ lastRetried }}</p>
  </main>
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

.row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.owner {
  display: block;
  color: #64748b;
}

.status {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}

.status-ok {
  background: #dcfce7;
  color: #166534;
}

.status-fail {
  background: #fee2e2;
  color: #991b1b;
}

.status-slow {
  background: #fef9c3;
  color: #854d0e;
}

button {
  font: inherit;
  border: 0;
  border-radius: 12px;
  padding: 6px 12px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
