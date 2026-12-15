<script setup>
// TODO: every new card needed one more prop. Let the parent pass its own markup into the header,
// the body, the empty state and the actions, and keep sensible defaults when it passes nothing.
defineProps({
  title: { type: String, required: true },
  empty: { type: Boolean, default: false },
  badge: { type: Number, default: null },
  items: { type: Array, default: () => [] },
  emptyText: { type: String, default: 'Nothing here yet' },
  actionLabel: { type: String, default: '' },
});

defineEmits(['action']);
</script>

<template>
  <article class="panel stack data-card">
    <header class="card-header">
      <h2 class="card-title">{{ title }} <span v-if="badge !== null" class="badge">{{ badge }}</span></h2>
    </header>
    <div v-if="empty" class="card-empty">{{ emptyText }}</div>
    <div v-else class="card-body">
      <ul>
        <li v-for="item in items" :key="item">{{ item }}</li>
      </ul>
    </div>
    <footer class="card-actions row">
      <button v-if="actionLabel" type="button" @click="$emit('action')">{{ actionLabel }}</button>
    </footer>
  </article>
</template>
<style scoped>
.card-title {
  margin: 0;
  font-size: 20px;
}

.card-empty {
  color: #64748b;
}

.card-actions {
  border-top: 1px solid #e2e8f0;
  padding-top: 12px;
}
</style>
