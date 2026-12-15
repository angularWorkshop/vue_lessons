<script setup>
defineProps({
  title: { type: String, required: true },
  empty: { type: Boolean, default: false },
});
</script>

<template>
  <article class="panel stack data-card">
    <header class="card-header">
      <slot name="header">
        <h2 class="card-title">{{ title }}</h2>
      </slot>
    </header>
    <div v-if="empty" class="card-empty">
      <slot name="empty">Nothing here yet</slot>
    </div>
    <div v-else class="card-body">
      <slot />
    </div>
    <footer v-if="$slots.actions" class="card-actions row">
      <slot name="actions" />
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
