<script setup>
import { usePreferencesStore } from '../stores/preferences-store.js';

const prefs = usePreferencesStore();
</script>

<template>
<article class="stack preview">
  <p class="summary">{{ prefs.theme }} / {{ prefs.density }}</p>
  <p v-if="prefs.isDark" class="note">Dark mode is on</p>
</article>
</template>
