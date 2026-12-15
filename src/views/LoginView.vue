<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useSessionStore } from '../stores/session.js';

const session = useSessionStore();
const route = useRoute();
const router = useRouter();

const email = ref('');
const password = ref('');

function targetAfterLogin() {
  const redirect = route.query.redirect;
  return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
    ? redirect
    : '/courses';
}

async function submit() {
  await session.login(email.value, password.value);
  if (session.isSignedIn) {
    await router.replace(targetAfterLogin());
  }
}
</script>

<template>
  <h2>Sign in</h2>
  <form class="login-form" @submit.prevent="submit">
    <input v-model="email" class="email" type="email" placeholder="Email" />
    <input v-model="password" class="password" type="password" placeholder="Password" />
    <button type="submit" class="sign-in" :disabled="session.pending">
      {{ session.pending ? 'Signing in...' : 'Sign in' }}
    </button>
  </form>
  <p v-if="session.error" class="error">{{ session.error }}</p>
  <p class="hint">Demo account: anna@example.com / vue-2026</p>
</template>

<style scoped>
.login-form {
  display: grid;
  gap: 10px;
  max-width: 320px;
}
</style>
