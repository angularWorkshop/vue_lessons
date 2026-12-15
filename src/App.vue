<script setup>
import { ref } from 'vue';
import { useFiltersStore } from './stores/filters-store.js';
import { usePermissionsStore } from './stores/permissions-store.js';
import { useSelectionStore } from './stores/selection-store.js';

const filters = useFiltersStore();
const selection = useSelectionStore();
const permissions = usePermissionsStore();

const items = ['item-1', 'item-2'];
const message = ref('');

function edit() {
  message.value = permissions.tryEdit() ? `Editing ${selection.selectedId}` : 'Not allowed';
}
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <h1>Admin</h1>
    <div class="row">
      <button type="button" class="level" @click="filters.setLevel('all')">All</button>
      <button type="button" class="level" @click="filters.setLevel('advanced')">Advanced</button>
    </div>
    <div class="row">
      <button v-for="id in items" :key="id" type="button" class="item" @click="selection.select(id)">
        Select {{ id }}
      </button>
      <button type="button" class="clear" @click="selection.clear()">Clear selection</button>
    </div>
    <p class="status">
      {{ filters.level }} / {{ selection.selectedId || 'none' }} / {{ permissions.canEdit ? 'can edit' : 'read only' }}
    </p>
    <p class="reason">{{ permissions.reason }}</p>
    <button type="button" class="edit" :disabled="!permissions.canEdit" @click="edit">Edit</button>
    <p v-if="message" class="message">{{ message }}</p>
  </section>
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
