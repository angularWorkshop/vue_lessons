<script setup>
import { ref } from 'vue';

const draft = ref('');
// TODO: count how many times this panel has been shown, including the first time.
const visits = ref(0);
</script>

<template>
  <section class="notes-panel panel stack">
    <h2>Notes</h2>
    <textarea v-model="draft" class="draft" rows="5" placeholder="Write a note"></textarea>
    <p class="visits">Visits: {{ visits }}</p>
  </section>
</template>
