<script setup>
import ReportsHeader from './ReportsHeader.vue';
</script>

<template>
<main class="screen">
  <article class="panel stack reports-layout">
    <ReportsHeader />
    <RouterView />
  </article>
</main>
</template>
