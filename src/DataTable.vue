<script setup lang="ts">
import type { Column, Row } from './types';

const props = withDefaults(
  defineProps<{
    columns: Column[];
    rows: Row[];
    emptyText?: string;
  }>(),
  {
    emptyText: 'No rows',
  },
);

const emit = defineEmits<{
  sort: [key: keyof Row];
}>();

function cell(row: Row, column: Column): string {
  return column.format ? column.format(row) : String(row[column.key]);
}
</script>

<template>
  <table class="data-table">
    <thead>
      <tr>
        <th
          v-for="column in props.columns"
          :key="column.key"
          :class="{ 'align-right': column.align === 'right' }"
        >
          <button type="button" class="sort" @click="emit('sort', column.key)">{{ column.label }}</button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in props.rows" :key="row.id" class="data-row">
        <td
          v-for="column in props.columns"
          :key="column.key"
          :class="{ 'align-right': column.align === 'right' }"
        >
          {{ cell(row, column) }}
        </td>
      </tr>
      <tr v-if="props.rows.length === 0">
        <td class="empty" :colspan="props.columns.length">{{ props.emptyText }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.data-table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  padding: 8px 12px;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
}

.align-right {
  text-align: right;
}

.sort {
  padding: 4px 8px;
}

.empty {
  color: #64748b;
}
</style>
