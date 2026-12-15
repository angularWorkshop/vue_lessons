<script setup>
import { ref } from 'vue';
import DataCard from './DataCard.vue';

const courses = ref(['Vue Intro', 'Pinia', 'Router']);
const drafts = ref([]);
const refreshed = ref(0);

function addCourse() {
  courses.value.push(`Course ${courses.value.length + 1}`);
}

function createDraft() {
  drafts.value.push(`Draft ${drafts.value.length + 1}`);
}
</script>

<template>
  <main class="screen">
    <DataCard title="Courses" class="catalog">
      <template #header>
        <h1>Catalog <span class="badge">{{ courses.length }}</span></h1>
      </template>
      <ul>
        <li v-for="course in courses" :key="course" class="course">{{ course }}</li>
      </ul>
      <template #actions>
        <button type="button" class="refresh" @click="refreshed++">Refresh</button>
        <button type="button" class="add" @click="addCourse">Add</button>
        <span v-if="refreshed" class="refreshed">Refreshed {{ refreshed }}</span>
      </template>
    </DataCard>

    <DataCard title="Drafts" class="drafts" :empty="drafts.length === 0">
      <ul>
        <li v-for="draft in drafts" :key="draft" class="draft">{{ draft }}</li>
      </ul>
      <template #empty>
        <p>No drafts yet.</p>
        <button type="button" class="create-draft" @click="createDraft">Create draft</button>
      </template>
    </DataCard>

    <DataCard title="Archive" class="archive" empty />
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
