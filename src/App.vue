<script setup>
import { ref } from 'vue';
import { useTasks } from './useTasks.js';

const { filter, left, visible, add, toggle, remove, rename } = useTasks([
  { id: 1, title: 'Write report', done: false },
  { id: 2, title: 'Book flights', done: true },
  { id: 3, title: 'Call bank', done: false },
]);

const newTitle = ref('');
const editingId = ref(null);
const draft = ref(null);

function submit() {
  add(newTitle.value);
  newTitle.value = '';
}

function startEdit(task) {
  editingId.value = task.id;
  draft.value = task;
}

function save() {
  rename(editingId.value, draft.value.title);
  editingId.value = null;
}

function cancel() {
  editingId.value = null;
}
</script>

<template>
  <main class="screen">
    <form class="row" @submit.prevent="submit">
      <input v-model="newTitle" class="new-task" placeholder="New task" />
      <button class="add" type="submit">Add</button>
    </form>

    <nav class="row">
      <button class="filter-all" type="button" @click="filter = 'all'">All</button>
      <button class="filter-active" type="button" @click="filter = 'active'">Active</button>
      <button class="filter-done" type="button" @click="filter = 'done'">Done</button>
    </nav>

    <ul class="panel stack">
      <li v-for="(task, index) in visible" :key="task.id" class="task row">
        <template v-if="editingId === task.id">
          <input v-model="draft.title" class="edit-input" />
          <button class="save" type="button" @click="save">Save</button>
          <button class="cancel" type="button" @click="cancel">Cancel</button>
        </template>
        <template v-else>
          <input class="toggle" type="checkbox" :checked="task.done" @change="toggle(task.id)" />
          <span class="title">{{ task.title }}</span>
          <button class="edit" type="button" @click="startEdit(task)">Edit</button>
          <button class="remove" type="button" @click="remove(index)">Remove</button>
        </template>
      </li>
    </ul>

    <p class="left">{{ left }} left</p>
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
