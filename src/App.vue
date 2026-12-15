<script setup>
import { useUiStore } from './stores/ui-store.js';

const ui = useUiStore();
</script>

<template>
  <main class="screen" :class="ui.screenClass">
    <section class="panel stack">
      <p class="theme">Theme: {{ ui.theme }}</p>
      <p class="density">Density: {{ ui.density }}</p>
      <div class="row">
        <button type="button" class="toggle" @click="ui.toggleTheme()">Toggle theme</button>
        <button type="button" class="comfortable" @click="ui.setDensity('comfortable')">Comfortable</button>
        <button type="button" class="compact" @click="ui.setDensity('compact')">Compact</button>
        <button type="button" class="reset" @click="ui.reset()">Reset</button>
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

.theme-dark {
  background: #0f172a;
  color: #e2e8f0;
}

.theme-dark .panel {
  background: #1e293b;
  border-color: #334155;
}

.density-compact .panel {
  padding: 8px;
}

.density-compact .stack {
  gap: 4px;
}
</style>
