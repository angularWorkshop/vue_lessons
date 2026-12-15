<script setup>
import { ref } from 'vue';

const note = ref('');
</script>

<template>
<main class="screen">
  <article class="panel stack layout">
    <h1>Dashboard Layout</h1>
    <input v-model="note" class="note" placeholder="Quick note" />
    <nav class="row tabs">
      <!-- TODO: links to the overview and the settings -->
    </nav>
    <!-- TODO: the current dashboard page goes here -->
  </article>
</main>
</template>

<style scoped>
.tabs a {
  padding: 8px 12px;
  border-radius: 10px;
  text-decoration: none;
}

.tabs a.router-link-exact-active {
  background: #2563eb;
  color: white;
}
</style>
