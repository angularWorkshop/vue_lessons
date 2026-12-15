<script setup>
import { onMounted, reactive } from 'vue';
import { fetchLessons } from './api.js';

const screen = reactive({
  isLoading: true,
  error: null,
  items: [],
});

async function loadLessons() {
  screen.isLoading = true;
  screen.error = null;
  try {
    screen.items = await fetchLessons();
  } catch (error) {
    screen.items = [];
    screen.error = error.message;
  } finally {
    screen.isLoading = false;
  }
}

onMounted(loadLessons);
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <h1>Fetch States</h1>
    <p v-if="screen.isLoading" class="state">Loading...</p>
    <div v-else-if="screen.error" class="state row">
      <p>Error: {{ screen.error }}</p>
      <button type="button" @click="loadLessons">Retry</button>
    </div>
    <p v-else-if="screen.items.length === 0" class="state">Nothing found</p>
    <ul v-else>
      <li v-for="item in screen.items" :key="item.id">{{ item.title }}</li>
    </ul>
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
