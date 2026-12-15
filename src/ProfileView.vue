<script setup lang="ts">
import type { Profile } from './api';
import type { RemoteResource } from './remote-resource';

defineProps<{ resource: RemoteResource<Profile> }>();

const emit = defineEmits<{ retry: [] }>();
</script>

<template>
  <section class="panel stack">
    <p v-if="resource.status === 'loading'" class="loading">Loading...</p>
    <p v-else-if="resource.status === 'error'" class="error">
      {{ resource.error }}
      <button type="button" class="retry" @click="emit('retry')">Retry</button>
    </p>
    <dl v-else class="profile">
      <dt>Name</dt>
      <dd class="name">{{ resource.data.name }}</dd>
      <dt>Email</dt>
      <dd class="email">{{ resource.data.email }}</dd>
    </dl>
  </section>
</template>
