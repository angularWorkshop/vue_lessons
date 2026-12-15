<script setup>
import { useRouter } from 'vue-router';
import { logout } from './auth.js';

const router = useRouter();

async function finishLogout() {
  logout();
  await router.push('/');
}
</script>

<template>
<main class="screen">
  <article class="panel stack">
    <h1>Admin Area</h1>
    <RouterLink to="/admin/reports?period=month">Monthly report</RouterLink>
    <button type="button" class="logout" @click="finishLogout">Logout</button>
  </article>
</main>
</template>
