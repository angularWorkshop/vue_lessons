<script setup>
import { onActivated, ref } from 'vue';

const draft = ref('');
const visits = ref(0);

onActivated(() => {
  visits.value += 1;
});
</script>

<template>
  <section class="notes-panel panel stack">
    <h2>Notes</h2>
    <textarea v-model="draft" class="draft" rows="5" placeholder="Write a note"></textarea>
    <p class="visits">Visits: {{ visits }}</p>
  </section>
</template>
