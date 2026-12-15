<script setup>
defineProps({
  theme: { type: String, required: true },
  density: { type: String, required: true },
});

const emit = defineEmits(['toggle-theme', 'set-density', 'reset']);
const densities = ['comfortable', 'compact'];
</script>

<template>
<section class="stack">
  <button type="button" class="toggle-theme" @click="emit('toggle-theme')">Toggle theme</button>
  <div class="row">
    <button
      v-for="item in densities"
      :key="item"
      type="button"
      class="density"
      :aria-pressed="density === item"
      @click="emit('set-density', item)"
    >
      {{ item }}
    </button>
  </div>
  <button type="button" class="reset" @click="emit('reset')">Reset</button>
</section>
</template>
