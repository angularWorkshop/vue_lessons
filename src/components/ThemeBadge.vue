<script setup>
import { inject } from 'vue';

const theme = inject('theme-context', { mode: 'light', accent: 'sky' });
</script>

<template>
  <p :class="['badge', theme.mode]">Theme: {{ theme.mode }} / {{ theme.accent }}</p>
</template>
