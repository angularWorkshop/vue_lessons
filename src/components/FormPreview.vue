<script setup>
import { inject } from 'vue';

const group = inject('form-group', { values: { name: '', email: '' } });
</script>

<template>
  <aside class="panel preview">Preview: {{ group.values.name || 'Guest' }} / {{ group.values.email || 'missing@example.com' }}</aside>
</template>
