<script setup>
const props = defineProps({
  modelValue: String,
});

function clearName() {
  // TODO: empty the name in the parent too.
}
</script>

<template>
  <label class="field">
    Profile name
    <input type="text" v-model="props.modelValue" />
  </label>
  <button type="button" class="clear" @click="clearName">Clear</button>
</template>

<style scoped>
.field {
  display: grid;
  gap: 8px;
}
</style>
