<script setup>
import { onErrorCaptured, ref } from 'vue';
import ReportPanel from './ReportPanel.vue';

const isOpen = ref(false);
const error = ref('');

function open() {
  error.value = '';
  isOpen.value = true;
}

onErrorCaptured(() => {
  error.value = 'Could not load the report';
  return false;
});
</script>

<template>
  <main class="screen">
    <section class="toolbar panel row">
      <span>Quarterly numbers</span>
      <button class="open" type="button" @click="open">Open report</button>

      <Teleport to="body">
        <div v-if="isOpen" class="modal-backdrop">
          <div class="modal panel stack" role="dialog" aria-modal="true">
            <p v-if="error" class="error">{{ error }}</p>
            <Suspense v-else>
              <ReportPanel report-id="q4" />
              <template #fallback>
                <p class="loading">Loading report…</p>
              </template>
            </Suspense>
            <button class="close" type="button" @click="isOpen = false">Close</button>
          </div>
        </div>
      </Teleport>
    </section>
  </main>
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

.toolbar {
  justify-content: space-between;
  overflow: hidden;
  transform: translateZ(0);
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(15, 23, 42, 0.45);
}

.modal {
  width: min(420px, 90vw);
}

.error {
  color: #b91c1c;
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
