<script setup>
// TODO: read the theme of the screen; without a screen around, use light / sky.
const theme = { mode: 'light', accent: 'sky' };
</script>

<template>
  <p class="badge">Theme: {{ theme.mode }} / {{ theme.accent }}</p>
</template>
