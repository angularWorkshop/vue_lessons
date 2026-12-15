<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
<main class="screen">
  <article class="panel stack">
    <h1>Reports</h1>
    <p class="period">Period: {{ route.query.period ?? 'week' }}</p>
  </article>
</main>
</template>
