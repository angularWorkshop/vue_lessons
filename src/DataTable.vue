<script setup lang="ts">
// TODO: describe the props and the sort event with types from ./types.
const props = defineProps(['columns', 'rows', 'emptyText']);
const emit = defineEmits(['sort']);
</script>

<template>
  <table class="data-table">
    <thead>
      <tr>
        <th v-for="column in props.columns" :key="column.key">
          <button type="button" class="sort">{{ column.label }}</button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in props.rows" :key="row.id" class="data-row">
        <td v-for="column in props.columns" :key="column.key">
          {{ row[column.key] }}
        </td>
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
