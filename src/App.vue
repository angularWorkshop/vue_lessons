<script setup>
import { computed, ref } from 'vue';
import { fetchOrders, login } from './api.js';

const email = ref('');
const password = ref('');
const user = ref(null);
const error = ref('');
const orders = ref([]);
const loading = ref(false);
const status = ref('all');

const visibleOrders = computed(() =>
  status.value === 'all' ? orders.value : orders.value.filter((order) => order.status === status.value),
);

async function submit() {
  error.value = '';
  try {
    user.value = await login(email.value.trim(), password.value);
  } catch {
    error.value = 'Wrong email or password';
    return;
  }

  loading.value = true;
  try {
    orders.value = await fetchOrders();
  } catch {
    error.value = 'Could not load orders';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="screen">
    <form v-if="!user" class="login panel stack" @submit.prevent="submit">
      <input v-model="email" class="email" type="email" placeholder="Email" />
      <input v-model="password" class="password" type="password" placeholder="Password" />
      <button class="sign-in" type="submit">Sign in</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>

    <section v-else class="orders panel stack">
      <h1 class="greeting">Hello, {{ user.name }}</h1>
      <select v-model="status" class="status-filter">
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="closed">Closed</option>
      </select>
      <p v-if="loading" class="loading">Loading orders…</p>
      <p v-else-if="error" class="error">{{ error }}</p>
      <ul v-else>
        <li v-for="order in visibleOrders" :key="order.id" class="order">{{ order.title }}</li>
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
