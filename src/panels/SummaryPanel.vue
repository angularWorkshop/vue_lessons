<script setup>
import { ref } from 'vue';

const expanded = ref(false);
</script>

<template>
  <section class="summary-panel panel stack">
    <h2>Summary</h2>
    <button class="toggle-details" type="button" @click="expanded = !expanded">
      {{ expanded ? 'Hide details' : 'Show details' }}
    </button>
    <p v-if="expanded" class="details">Three steps before the article goes out.</p>
  </section>
</template>
