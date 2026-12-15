<script setup>
import { reactive } from 'vue';
import { statusCardSeed } from './status-card-seed.js';

const card = reactive({
  ...statusCardSeed,
});

function markChecked() {
  card.status = 'ok';
  card.statusLabel = 'Привязки проверены';
}

function togglePinned() {
  card.isPinned = !card.isPinned;
}

function toggleCompact() {
  card.isCompact = !card.isCompact;
}
</script>

<template>
  <section
    class="status-card"
    :class="{
      'status-card--warning': card.status === 'warning',
      'status-card--pinned': card.isPinned,
      'status-card--compact': card.isCompact,
    }"
    :data-status="card.status"
    :aria-label="card.ariaLabel"
  >
    <p class="eyebrow">{{ card.statusLabel }}</p>
    <h1>{{ card.title }}</h1>
    <p>Состояние: {{ card.status }}</p>
    <div class="actions">
      <button type="button" @click="markChecked">Отметить проверенным</button>
      <button type="button" :aria-pressed="card.isPinned" @click="togglePinned">Закрепить</button>
      <button type="button" :aria-pressed="card.isCompact" @click="toggleCompact">Компактный вид</button>
    </div>
  </section>
</template>

<style scoped>
.status-card {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 12px;
  align-content: center;
  background: #fff7ed;
  color: #7c2d12;
  border: 1px solid #fdba74;
  font-family: Arial, sans-serif;
}

.status-card--warning {
  box-shadow: inset 0 0 0 2px #f97316;
}

.status-card--pinned {
  border-left: 8px solid #ea580c;
}

.status-card--compact {
  max-width: 520px;
}

.eyebrow {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ea580c;
}

h1, p {
  margin: 0;
}

h1 {
  font-size: 38px;
  line-height: 1.1;
}

p {
  font-size: 18px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button {
  padding: 10px 16px;
  border: 1px solid #ea580c;
  border-radius: 999px;
  background: #ffffff;
  color: #7c2d12;
  font-size: 16px;
  font-weight: 700;
}

button[aria-pressed="true"] {
  background: #ea580c;
  color: #ffffff;
}
</style>
