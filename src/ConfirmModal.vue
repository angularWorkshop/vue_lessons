<script setup lang="ts">
import { ref } from 'vue';

// TODO: describe the props and events with types, without any.
const props = defineProps(['title', 'confirmLabel', 'requireReason']);
const emit = defineEmits(['confirm', 'cancel']);

const reason = ref('');

function confirm() {
  emit('confirm', reason.value);
}
</script>

<template>
  <section class="panel stack modal">
    <h2>{{ title }}</h2>
    <textarea v-model="reason" class="reason" placeholder="Reason"></textarea>
    <div class="row">
      <button type="button" class="confirm" @click="confirm">{{ confirmLabel }}</button>
      <button type="button" class="cancel" @click="emit('cancel')">Cancel</button>
    </div>
  </section>
</template>
