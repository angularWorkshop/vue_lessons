<script setup>
const props = defineProps({
  theme: { type: String, required: true },
  density: { type: String, required: true },
});
</script>

<template>
<article class="stack preview">
  <p class="summary">{{ props.theme }} / {{ props.density }}</p>
  <p v-if="props.theme === 'dark'" class="note">Dark mode is on</p>
</article>
</template>
