<script setup>
defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
});
</script>

<template>
  <!-- TODO: let the parent decide what goes into each cell and what an empty table says. -->
  <table class="report-table">
    <thead>
      <tr>
        <th v-for="column in columns" :key="column.key">{{ column.label }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row.id" class="report-row">
        <td v-for="column in columns" :key="column.key" :class="`cell-${column.key}`">
          {{ row[column.key] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.report-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 14px;
  overflow: hidden;
}

th,
td {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
}

th {
  font-size: 13px;
  color: #475569;
  background: #f1f5f9;
}
</style>
