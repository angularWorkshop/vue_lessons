<script setup>
import { ref } from 'vue';
import PreviewCard from './components/PreviewCard.vue';
import SettingsPanel from './components/SettingsPanel.vue';

const theme = ref('light');
const density = ref('comfortable');

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
}

function setDensity(value) {
  density.value = value;
}

function reset() {
  theme.value = 'light';
  density.value = 'comfortable';
}
</script>

<template>
<main class="screen">
  <section class="panel stack" :class="[`theme-${theme}`, `density-${density}`]">
    <h1>Preferences</h1>
    <SettingsPanel
      :theme="theme"
      :density="density"
      @toggle-theme="toggleTheme"
      @set-density="setDensity"
      @reset="reset"
    />
    <PreviewCard :theme="theme" :density="density" />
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
  color: #f8fafc;
  border-color: #334155;
}

.density-compact {
  gap: 6px;
  padding: 10px;
}

button[aria-pressed="true"] {
  background: #1e3a8a;
}
</style>
