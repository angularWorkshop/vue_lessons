<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { parseUserId } from '../route-types';
import { ROLES, useUsersStore } from '../stores/users';

const route = useRoute();
const router = useRouter();
const store = useUsersStore();

// TODO: the id can be wrong and the user can be missing; show both cases and keep the draft in sync with the route.
const userId = computed(() => parseUserId(route.params.id));
const user = computed(() => store.byId(userId.value));
const draft = reactive({ name: user.value.name, role: user.value.role });

function save() {
  store.rename(userId.value, draft.name);
  store.setRole(userId.value, draft.role);
  router.push('/users');
}
</script>

<template>
  <form class="stack editor" @submit.prevent="save">
    <label>Name <input v-model="draft.name" class="name" /></label>
    <label>
      Role
      <select v-model="draft.role" class="role">
        <option v-for="role in ROLES" :key="role" :value="role">{{ role }}</option>
      </select>
    </label>
    <button type="submit" class="save">Save</button>
  </form>
</template>
