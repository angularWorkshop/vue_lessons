<script setup>
import { ref } from 'vue';

const cards = [
  { id: 'card-1', title: 'Intro' },
  { id: 'card-2', title: 'Components' },
  { id: 'card-3', title: 'Router' },
  { id: 'card-4', title: 'Pinia' },
];

const activeId = ref(null);

function markActive(id) {
  activeId.value = id;
}

const vViewport = {
  mounted(el, binding) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) binding.value();
      }
    });
    observer.observe(el);
    el._viewportObserver = observer;
  },
  unmounted(el) {
    el._viewportObserver?.disconnect();
    delete el._viewportObserver;
  },
};
</script>

<template>
<main class="screen">
  <header class="panel status">
    <h1>Viewport Directive</h1>
    <p>Active: {{ activeId || 'none' }}</p>
  </header>
  <article
    v-for="card in cards"
    :key="card.id"
    v-viewport="() => markActive(card.id)"
    :data-id="card.id"
    :class="['panel', 'card', { active: activeId === card.id }]"
  >
    {{ card.title }}
  </article>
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

.status {
  position: sticky;
  top: 16px;
  z-index: 1;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

.status h1,
.status p {
  margin: 0;
}

.card {
  min-height: 90vh;
  display: grid;
  place-items: center;
  font-size: 28px;
}

.active {
  outline: 3px solid #2563eb;
}
</style>
