<script setup lang="ts">
import { useUsersStore } from '../stores/users';

const store = useUsersStore();
</script>

<template>
  <ul class="stack">
    <li v-for="user in store.users" :key="user.id" class="user">
      <RouterLink :to="`/users/${user.id}`">{{ user.name }} ({{ user.role }})</RouterLink>
    </li>
  </ul>
</template>
