<script setup>
import { ref } from 'vue';
import { createDeferredSearch } from './api.js';

const query = ref('');
const results = ref([]);
const isSearching = ref(false);
const error = ref('');
let requestId = 0;

async function runSearch() {
  const current = ++requestId;
  isSearching.value = true;
  error.value = '';
  try {
    const nextResults = await createDeferredSearch(query.value);
    if (current !== requestId) return;
    results.value = nextResults;
  } catch (failure) {
    if (current !== requestId) return;
    results.value = [];
    error.value = failure.message;
  } finally {
    if (current === requestId) {
      isSearching.value = false;
    }
  }
}
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <div class="row">
      <input v-model="query" placeholder="Search" />
      <button type="button" @click="runSearch">Run</button>
    </div>
    <p v-if="isSearching">Searching...</p>
    <p v-else-if="error">Error: {{ error }}</p>
    <ul>
      <li v-for="item in results" :key="item.id">{{ item.title }}</li>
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
