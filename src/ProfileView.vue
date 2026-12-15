<script setup lang="ts">
// TODO: type the resource prop and show each state of it.
defineProps(['resource']);

const emit = defineEmits(['retry']);
</script>

<template>
  <section class="panel stack">
    <dl class="profile">
      <dt>Name</dt>
      <dd class="name">{{ resource.data?.name }}</dd>
      <dt>Email</dt>
      <dd class="email">{{ resource.data?.email }}</dd>
    </dl>
  </section>
</template>
