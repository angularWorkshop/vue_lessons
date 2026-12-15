<script setup>
import { ref } from 'vue';
import UserBadge from './components/UserBadge.vue';
import { useAuthStore } from './stores/auth-store.js';

const auth = useAuthStore();
const name = ref('');

function login() {
  auth.loginAs(name.value);
  name.value = '';
}
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <header class="row">
      <h1>Auth Store</h1>
      <UserBadge />
    </header>
    <p class="greeting">{{ auth.displayName }}</p>
    <div v-if="auth.isLoggedIn" class="row">
      <button type="button" class="logout" @click="auth.logout()">Logout</button>
    </div>
    <form v-else class="row" @submit.prevent="login">
      <input v-model="name" placeholder="Your name" />
      <button type="submit" class="login">Login</button>
    </form>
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
