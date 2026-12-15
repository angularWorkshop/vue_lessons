<script setup>
import { useRoute, useRouter } from 'vue-router';
import { login } from './auth.js';

const route = useRoute();
const router = useRouter();

function safeTarget(target) {
  if (typeof target !== 'string') return '/';
  if (!target.startsWith('/') || target.startsWith('//')) return '/';
  if (target.startsWith('/login')) return '/';
  return target;
}

async function finishLogin() {
  login();
  await router.replace(safeTarget(route.query.redirect));
}
</script>

<template>
<main class="screen">
  <article class="panel stack">
    <h1>Login</h1>
    <button type="button" class="login" @click="finishLogin">Login</button>
  </article>
</main>
</template>
