<script setup>
import { computed, ref } from 'vue';
import NotesPanel from './panels/NotesPanel.vue';
import ChecklistPanel from './panels/ChecklistPanel.vue';
import SummaryPanel from './panels/SummaryPanel.vue';

const tabs = [
  { id: 'notes', label: 'Notes' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'summary', label: 'Summary' },
];

const panels = {
  notes: NotesPanel,
  checklist: ChecklistPanel,
  summary: SummaryPanel,
};

const active = ref('notes');
const currentPanel = computed(() => panels[active.value]);
</script>

<template>
  <main class="screen">
    <nav class="row" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="tab"
        :class="{ active: tab.id === active }"
        type="button"
        role="tab"
        :aria-selected="tab.id === active ? 'true' : 'false'"
        @click="active = tab.id"
      >
        {{ tab.label }}
      </button>
    </nav>

    <KeepAlive :include="['NotesPanel', 'ChecklistPanel']">
      <component :is="currentPanel" />
    </KeepAlive>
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

.tab.active {
  background: #0f172a;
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
