<script setup>
import { computed, ref } from 'vue';
import { readTheme, readViewportWidth, saveTheme } from './browser.js';

// TODO: on the server this component crashes, and in the browser its first render
// differs from the server HTML. Read the browser only after the component is on the page.
const theme = ref(readTheme());
const width = ref(readViewportWidth());

const widthText = computed(() => (width.value === null ? 'unknown' : `${width.value}px`));

function updateWidth() {
  width.value = readViewportWidth();
}

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  saveTheme(theme.value);
}

window.addEventListener('resize', updateWidth);
</script>

<template>
  <main class="screen" :class="`theme-${theme}`">
    <section class="panel">
      <h1>Display settings</h1>
      <p class="theme">Theme: {{ theme }}</p>
      <p class="width">Width: {{ widthText }}</p>
      <button type="button" class="toggle-theme" @click="toggleTheme">Switch theme</button>
    </section>
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.screen {
  min-height: 100vh;
  padding: 32px;
  box-sizing: border-box;
}

.theme-light {
  background: #f8fafc;
  color: #0f172a;
}

.theme-dark {
  background: #0f172a;
  color: #f8fafc;
}

.panel {
  max-width: 420px;
  padding: 18px;
  border-radius: 18px;
  border: 1px solid #94a3b8;
}

.panel h1 {
  margin-top: 0;
}

.toggle-theme {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  font: inherit;
  cursor: pointer;
}
</style>
