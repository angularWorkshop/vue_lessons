<script setup>
import { ref } from 'vue';
import { config } from './config.js';
import { createLogger } from './logger.js';

const entries = ref([]);

function remember(level) {
  return (message, details) => {
    entries.value.push({ id: entries.value.length + 1, level, text: `${message} ${JSON.stringify(details)}` });
  };
}

const logger = createLogger(config, {
  debug: remember('debug'),
  info: remember('info'),
  warn: remember('warn'),
  error: remember('error'),
});

function startCheckout() {
  logger.info('Checkout started', { cartId: 'c-42', user: { email: 'anna@example.com', token: 'tok-123' } });
}

function failPayment() {
  logger.error('Payment failed', { cartId: 'c-42', authorization: 'Bearer tok-123' });
}
</script>

<template>
  <main class="screen">
    <section class="panel">
      <h1 class="app-name">{{ config.appName }}</h1>
      <p class="environment">Environment: {{ config.environment }}</p>
      <p class="api">API: {{ config.apiBaseUrl }}</p>
      <div class="row">
        <button type="button" class="checkout" @click="startCheckout">Start checkout</button>
        <button type="button" class="fail" @click="failPayment">Fail payment</button>
      </div>
    </section>
    <section class="panel">
      <h2>Recent events</h2>
      <p v-if="entries.length === 0" class="no-events">No events yet</p>
      <ul v-else class="events">
        <li v-for="entry in entries" :key="entry.id" class="log-entry" :class="entry.level">
          {{ entry.text }}
        </li>
      </ul>
    </section>
  </main>
</template>

<style>
body {
  margin: 0;
  background: #f8fafc;
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.screen {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 16px;
}

.panel {
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
}

.panel h1,
.panel h2 {
  margin-top: 0;
}

.row {
  display: flex;
  gap: 8px;
}

button {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  font: inherit;
  cursor: pointer;
}

.events {
  margin: 0;
  padding-left: 20px;
  font-family: Consolas, monospace;
  font-size: 13px;
}

.log-entry.error {
  color: #b91c1c;
}
</style>
