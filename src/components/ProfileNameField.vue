<script setup>
const profileName = defineModel();

function clearName() {
  profileName.value = '';
}
</script>

<template>
  <label class="field">
    Profile name
    <input type="text" v-model="profileName" />
  </label>
  <button type="button" class="clear" @click="clearName">Clear</button>
</template>

<style scoped>
.field {
  display: grid;
  gap: 8px;
}
</style>
