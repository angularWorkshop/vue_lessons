<script setup>
import { useStatusStore } from './stores/status-store.js';

const store = useStatusStore();

function toggle(post) {
  store.setStatus(post.id, post.status === 'published' ? 'draft' : 'published');
}
</script>

<template>
  <main class="screen">
    <section class="panel stack">
      <p class="count">Published: {{ store.publishedCount }}</p>
      <ul class="stack">
        <li v-for="post in store.posts" :key="post.id" class="post row" :data-id="post.id">
          <strong class="title">{{ post.title }}</strong>
          <span class="status">{{ post.status }}</span>
          <button
            type="button"
            class="toggle"
            :disabled="store.pending.includes(post.id)"
            @click="toggle(post)"
          >
            {{ post.status === 'published' ? 'Unpublish' : 'Publish' }}
          </button>
          <span v-if="store.pending.includes(post.id)" class="saving">Saving...</span>
        </li>
      </ul>
      <p v-if="store.error" class="error">{{ store.error }}</p>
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

.post {
  list-style: none;
}

.status {
  color: #475569;
}

.saving {
  color: #64748b;
  font-size: 14px;
}

.error {
  margin: 0;
  color: #b91c1c;
}
</style>
