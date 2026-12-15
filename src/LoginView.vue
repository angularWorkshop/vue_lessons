<script setup>
import { useRouter } from 'vue-router';
import { login } from './auth.js';

const router = useRouter();

async function finishLogin() {
  login();
  // TODO: return the user to the page they wanted to open before the login.
  // Only pages of this app count; anything else, and the login page itself, leads home.
  await router.replace('/');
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
