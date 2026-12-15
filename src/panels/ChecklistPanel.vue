<script setup>
import { computed, ref } from 'vue';

const items = ref([
  { id: 'c1', text: 'Review the draft', done: false },
  { id: 'c2', text: 'Add links', done: false },
  { id: 'c3', text: 'Send to the editor', done: false },
]);

const doneCount = computed(() => items.value.filter((item) => item.done).length);
</script>

<template>
  <section class="checklist-panel panel stack">
    <h2>Checklist</h2>
    <ul>
      <li v-for="item in items" :key="item.id" class="item">
        <label class="row">
          <input v-model="item.done" type="checkbox" />
          {{ item.text }}
        </label>
      </li>
    </ul>
    <p class="done-count">{{ doneCount }} / {{ items.length }} done</p>
  </section>
</template>
