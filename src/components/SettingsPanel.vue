<script setup>
import { usePreferencesStore } from '../stores/preferences-store.js';

const prefs = usePreferencesStore();
const densities = ['comfortable', 'compact'];
</script>

<template>
<section class="stack">
  <button type="button" class="toggle-theme" @click="prefs.toggleTheme()">Toggle theme</button>
  <div class="row">
    <button
      v-for="density in densities"
      :key="density"
      type="button"
      class="density"
      :aria-pressed="prefs.density === density"
      @click="prefs.setDensity(density)"
    >
      {{ density }}
    </button>
  </div>
  <button type="button" class="reset" @click="prefs.reset()">Reset</button>
</section>
</template>
