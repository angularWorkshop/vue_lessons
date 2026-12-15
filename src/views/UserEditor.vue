<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { parseUserId } from '../route-types';
import { ROLES, useUsersStore } from '../stores/users';
import type { Role } from '../stores/users';

const route = useRoute();
const router = useRouter();
const store = useUsersStore();

const userId = computed(() => parseUserId(route.params.id));
const user = computed(() => (userId.value === null ? undefined : store.byId(userId.value)));

const draft = reactive<{ name: string; role: Role }>({ name: '', role: 'viewer' });
const error = ref('');

watch(
  user,
  (current) => {
    error.value = '';
    if (!current) return;
    draft.name = current.name;
    draft.role = current.role;
  },
  { immediate: true },
);

function save() {
  const id = userId.value;
  if (id === null) return;
  if (!store.rename(id, draft.name)) {
    error.value = 'Name is required';
    return;
  }
  store.setRole(id, draft.role);
  router.push('/users');
}
</script>

<template>
  <p v-if="userId === null" class="invalid">Invalid user id</p>
  <p v-else-if="!user" class="missing">User {{ userId }} not found</p>
  <form v-else class="stack editor" @submit.prevent="save">
    <label>Name <input v-model="draft.name" class="name" /></label>
    <label>
      Role
      <select v-model="draft.role" class="role">
        <option v-for="role in ROLES" :key="role" :value="role">{{ role }}</option>
      </select>
    </label>
    <p v-if="error" class="error">{{ error }}</p>
    <button type="submit" class="save">Save</button>
  </form>
</template>
