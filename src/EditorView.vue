<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { findOperation, renameOperation } from './operations.js';

const route = useRoute();
const router = useRouter();

const operation = computed(() => findOperation(route.params.id));
const draft = ref('');

watch(
  operation,
  (current) => {
    draft.value = current ? current.title : '';
  },
  { immediate: true },
);

const canSave = computed(() => draft.value.trim() !== '');

function save() {
  if (!canSave.value) {
    return;
  }
  renameOperation(operation.value.id, draft.value.trim());
  router.push('/');
}

function cancel() {
  router.push('/');
}
</script>

<template>
<section v-if="operation" class="stack">
  <h2>Editor {{ operation.id }}</h2>
  <input v-model="draft" aria-label="Title" />
  <div class="row">
    <button type="button" class="save" :disabled="!canSave" @click="save">Save</button>
    <button type="button" class="cancel" @click="cancel">Cancel</button>
  </div>
</section>
<section v-else class="stack">
  <p>Operation not found</p>
  <RouterLink to="/">Back to queue</RouterLink>
</section>
</template>

<style scoped>
:global(body) {
  margin: 0;
}

.screen {
  min-height: 100vh;
  padding: 32px;
  display: grid;
  gap: 16px;
  align-content: start;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  color: #0f172a;
  font-family: Arial, sans-serif;
}

.panel {
  padding: 18px;
  border-radius: 18px;
  background: white;
  border: 1px solid #dbeafe;
}

.stack {
  display: grid;
  gap: 12px;
}

.row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

button,
input,
select {
  font: inherit;
}

button {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

button[disabled] {
  opacity: 0.55;
  cursor: not-allowed;
}

input,
select {
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #cbd5e1;
}

ul {
  margin: 0;
  padding-left: 20px;
}
</style>
