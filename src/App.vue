<script setup lang="ts">
import { ref } from 'vue';
import { emptyProfile, validateProfile } from './profile';
import type { ProfileForm } from './profile';
import { useForm } from './useForm';

const form = useForm(emptyProfile, validateProfile);
const { values, errors, dirty } = form;
const saved = ref<ProfileForm | null>(null);

function save() {
  form.submit((result) => {
    saved.value = result;
  });
}
</script>

<template>
  <main class="screen">
    <form class="panel stack" @submit.prevent="save">
      <label>Name <input v-model="values.name" class="name" /></label>
      <p v-if="errors.name" class="error error-name">{{ errors.name }}</p>
      <label>Email <input v-model="values.email" class="email" /></label>
      <p v-if="errors.email" class="error error-email">{{ errors.email }}</p>
      <label>Age <input v-model.number="values.age" class="age" type="number" /></label>
      <p v-if="errors.age" class="error error-age">{{ errors.age }}</p>
      <label><input v-model="values.newsletter" class="newsletter" type="checkbox" /> Newsletter</label>
      <p v-if="dirty" class="dirty">Unsaved changes</p>
      <div class="row">
        <button type="submit" class="save">Save</button>
        <button type="button" class="reset" @click="form.reset()">Reset</button>
      </div>
      <p v-if="saved" class="saved">Saved: {{ saved.name }}, {{ saved.age }}{{ saved.newsletter ? ', newsletter' : '' }}</p>
    </form>
  </main>
</template>

<style scoped>:global(body) {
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