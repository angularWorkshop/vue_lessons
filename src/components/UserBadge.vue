<script setup>
import { useAuthStore } from '../stores/auth-store.js';

const auth = useAuthStore();
</script>

<template>
<span class="badge" :class="{ online: auth.isLoggedIn }">{{ auth.isLoggedIn ? auth.displayName : 'Not signed in' }}</span>
</template>

<style scoped>
.badge {
  padding: 4px 10px;
  border-radius: 999px;
  background: #e2e8f0;
  font-size: 14px;
}

.online {
  background: #dcfce7;
}
</style>
