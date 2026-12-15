<script setup>
import { RouterView, useRouter } from 'vue-router';
import { useSessionStore } from './stores/session.js';
import { useAppError } from './monitoring.js';

const session = useSessionStore();
const router = useRouter();
const appError = useAppError();

async function signOut() {
  session.logout();
  await router.push('/login');
}
</script>

<template>
  <div class="shell">
    <header class="app-header">
      <h1>Learning platform</h1>
      <div v-if="session.isSignedIn" class="account">
        <span class="user">Signed in as {{ session.user.name }}</span>
        <button type="button" class="logout" @click="signOut">Sign out</button>
      </div>
    </header>
    <p v-if="appError" class="app-error">{{ appError }}</p>
    <main class="page">
      <RouterView />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  background: #f8fafc;
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.shell {
  max-width: 680px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 16px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.app-header h1 {
  margin: 0;
  font-size: 22px;
}

.account {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page {
  padding: 20px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
  display: grid;
  gap: 12px;
}

.page h2 {
  margin: 0;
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

button[disabled] {
  opacity: 0.55;
  cursor: not-allowed;
}

input {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
  font: inherit;
}

a {
  color: #2563eb;
}

.app-error {
  margin: 0;
  padding: 12px;
  border-radius: 12px;
  background: #fee2e2;
  color: #b91c1c;
}

.error {
  color: #b91c1c;
}

.hint {
  color: #64748b;
  font-size: 14px;
}
</style>
