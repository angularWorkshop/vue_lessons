<script setup>
import { provide, reactive } from 'vue';
import FormField from './FormField.vue';
import FormPreview from './FormPreview.vue';

const values = reactive({
  name: '',
  email: '',
});

function update(field, value) {
  values[field] = value;
}

function reset() {
  values.name = '';
  values.email = '';
}

provide('form-group', { values, update });
</script>

<template>
  <section class="panel stack form-group">
    <h1>Form Group</h1>
    <FormField field="name" label="Name" />
    <FormField field="email" label="Email" />
    <FormPreview />
    <button type="button" class="reset" @click="reset">Reset</button>
  </section>
</template>
