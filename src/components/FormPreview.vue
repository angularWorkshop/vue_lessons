<script setup>
// TODO: read the values of the nearest FormGroup; outside a group show the empty values.
const group = { values: { name: '', email: '' } };
</script>

<template>
  <aside class="panel preview">Preview: {{ group.values.name || 'Guest' }} / {{ group.values.email || 'missing@example.com' }}</aside>
</template>
