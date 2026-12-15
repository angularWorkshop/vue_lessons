<script setup>
import { ref } from 'vue';
import ItemCard from './ItemCard.vue';

const items = ref([
  { id: 'a1', title: 'Old invoices', tag: 'finance' },
  { id: 'a2', title: 'Test accounts' },
  { id: 'a3', title: 'Draft posts' },
]);
const archived = ref([]);

function remove(id) {
  items.value = items.value.filter((item) => item.id !== id);
}

function archive(item) {
  archived.value.push(item.title);
  remove(item.id);
}
</script>

<template>
  <main class="screen">
    <h1>Cleanup</h1>
    <template v-for="item in items" :key="item.id">
      <ItemCard v-if="item.id === 'a1'" :item="item" @remove="remove">
        <template #default="{ item: card }">
          <strong>{{ card.title }}</strong> <small class="tag">{{ card.tag }}</small>
        </template>
      </ItemCard>
      <ItemCard v-else-if="item.id === 'a2'" :item="item" confirm @remove="remove" />
      <ItemCard v-else :item="item" @remove="remove">
        <template #actions>
          <button class="archive" type="button" @click="archive(item)">Archive</button>
        </template>
      </ItemCard>
    </template>
    <p v-if="archived.length" class="archived">Archived: {{ archived.join(', ') }}</p>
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
</style>
