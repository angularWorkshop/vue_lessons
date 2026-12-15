<script setup>
import { nextTick, ref } from 'vue';

const isOpen = ref(false);
const searchInput = ref(null);
const openButton = ref(null);
const tags = ref(['vue']);
const tagInputs = ref([]);

async function openSearch() {
  isOpen.value = true;
  await nextTick();
  searchInput.value?.focus();
}

function closeSearch() {
  isOpen.value = false;
  openButton.value?.focus();
}

async function addTag() {
  tags.value.push('');
  await nextTick();
  tagInputs.value[tagInputs.value.length - 1]?.focus();
}
</script>

<template>
<main class="screen">
  <section class="panel stack">
    <h1>Search Focus</h1>
    <button ref="openButton" type="button" class="open" @click="openSearch">Open search</button>
    <input
      v-if="isOpen"
      ref="searchInput"
      class="search"
      placeholder="Search courses"
      @keydown.esc="closeSearch"
    />
  </section>
  <section class="panel stack">
    <h2>Tags</h2>
    <ul class="stack">
      <li v-for="(tag, index) in tags" :key="index">
        <input ref="tagInputs" v-model="tags[index]" class="tag" placeholder="Tag" />
      </li>
    </ul>
    <button type="button" class="add-tag" @click="addTag">Add tag</button>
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
</style>
