<script setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useOperations } from './useOperations.js';

const DELAY_MS = 300;

const route = useRoute();
const router = useRouter();
const { state, load } = useOperations();
const query = ref('');
let timeoutId = null;

function queryFromUrl() {
  return route.query.q ?? '';
}

watch(
  () => route.query.q,
  () => {
    query.value = queryFromUrl();
    load(queryFromUrl());
  },
  { immediate: true },
);

watch(query, (value) => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    const text = value.trim();
    if (text === queryFromUrl()) {
      return;
    }
    router.replace({ query: text ? { q: text } : {} });
  }, DELAY_MS);
});

onBeforeUnmount(() => {
  clearTimeout(timeoutId);
});

function retry() {
  load(queryFromUrl());
}
</script>

<template>
<section class="screen">
  <article class="panel stack">
    <h1>Operations Queue</h1>
    <input v-model="query" placeholder="Search tasks" />
    <p v-if="state.loading">Loading...</p>
    <div v-else-if="state.error" class="row">
      <p>Error: {{ state.error }}</p>
      <button type="button" @click="retry">Retry</button>
    </div>
    <p v-else-if="state.items.length === 0">Nothing in queue</p>
    <ul v-else>
      <li v-for="item in state.items" :key="item.id">{{ item.title }}</li>
    </ul>
  </article>
</section>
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
