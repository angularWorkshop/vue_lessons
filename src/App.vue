<script setup>
import { reactive } from 'vue';
import { actionPanelSeed } from './action-panel-seed.js';

const panel = reactive({
  ...actionPanelSeed,
});

// TODO: every click on «Запустить» adds one to the counter, the panel becomes active
// and remembers that the last action was primary.
function handlePrimaryAction() {}

// TODO: «Проверить» sends the panel to review and remembers the secondary action.
function handleSecondaryAction() {}

// TODO: «Сбросить» brings status, counter and last action back to the values from actionPanelSeed.
function resetPanel() {}

// TODO: none of the buttons calls its function yet.
</script>

<template>
  <section class="action-panel">
    <p>{{ panel.eyebrow }}</p>
    <h1>{{ panel.title }}</h1>
    <p>Статус: {{ panel.status }}</p>
    <p>Кликов: {{ panel.clickCount }}</p>
    <p>Последнее действие: {{ panel.lastAction }}</p>
    <div class="actions">
      <button type="button">{{ panel.primaryLabel }}</button>
      <button type="button">{{ panel.secondaryLabel }}</button>
      <button type="button">{{ panel.resetLabel }}</button>
    </div>
  </section>
</template>

<style scoped>
.action-panel {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: center;
  background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.actions {
  display: flex;
  gap: 12px;
}

button {
  border: 0;
  border-radius: 999px;
  padding: 12px 16px;
  background: #2563eb;
  color: white;
  font-weight: 700;
}
</style>
