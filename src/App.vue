<script setup>
import { onMounted, reactive } from 'vue';
import { fetchLessons } from './api.js';

const screen = reactive({
  isLoading: false,
  error: null,
  items: [],
});

// TODO: the screen is blank while the request is pending, after a failure and for an empty list.
// Give every state its own message and let the user try again after an error.
onMounted(async () => {
  screen.items = await fetchLessons();
});
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <h1>Fetch States</h1>
    <ul>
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
