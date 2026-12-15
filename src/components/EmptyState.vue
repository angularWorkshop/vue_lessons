<script setup>
defineEmits(['clear']);
</script>

<template>
  <section class="empty-state">
    <p>No products match the current search.</p>
    <button type="button" class="clear-search" @click="$emit('clear')">Clear search</button>
  </section>
</template>

<style scoped>
.empty-state {
  padding: 18px;
  border-radius: 16px;
  background: #fee2e2;
}
</style>
