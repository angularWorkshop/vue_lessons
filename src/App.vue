<script setup>
import { ref } from 'vue';

const filtersOpen = ref(false);
const sortOpen = ref(false);

function closeFilters() {
  filtersOpen.value = false;
}

function closeSort() {
  sortOpen.value = false;
}

const vClickOutside = {
  mounted(el, binding) {
    const handler = event => {
      if (el.contains(event.target)) return;
      binding.value();
    };
    el._clickOutside = handler;
    document.addEventListener('click', handler);
  },
  unmounted(el) {
    document.removeEventListener('click', el._clickOutside);
    delete el._clickOutside;
  },
};
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <h1>Click Outside</h1>
    <div class="row">
      <div v-click-outside="closeFilters" class="menu filters">
        <button type="button" class="toggle" @click="filtersOpen = !filtersOpen">Filters</button>
        <div v-if="filtersOpen" class="panel dropdown">
          <p>Show <strong>only new</strong> items</p>
          <button type="button" class="inner">Apply</button>
        </div>
      </div>
      <div v-click-outside="closeSort" class="menu sort">
        <button type="button" class="toggle" @click="sortOpen = !sortOpen">Sort</button>
        <div v-if="sortOpen" class="panel dropdown">
          <p>Sort by <strong>date</strong></p>
          <button type="button" class="inner">Apply</button>
        </div>
      </div>
    </div>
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

.menu {
  position: relative;
  display: grid;
  gap: 8px;
  align-content: start;
}

.dropdown {
  min-width: 220px;
}

.row {
  display: flex;
  gap: 8px;
  align-items: start;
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
