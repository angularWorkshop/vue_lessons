<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ConfirmResult } from './types';

const props = withDefaults(
  defineProps<{
    title: string;
    confirmLabel?: string;
    requireReason?: boolean;
  }>(),
  {
    confirmLabel: 'Confirm',
    requireReason: false,
  },
);

const emit = defineEmits<{
  confirm: [result: ConfirmResult];
  cancel: [];
}>();

const reason = ref('');
const blocked = computed(() => props.requireReason && reason.value.trim() === '');

function confirm() {
  if (blocked.value) return;
  emit('confirm', { accepted: true, reason: reason.value.trim() });
}
</script>

<template>
  <section class="panel stack modal">
    <h2>{{ title }}</h2>
    <textarea v-model="reason" class="reason" placeholder="Reason"></textarea>
    <div class="row">
      <button type="button" class="confirm" :disabled="blocked" @click="confirm">{{ confirmLabel }}</button>
      <button type="button" class="cancel" @click="emit('cancel')">Cancel</button>
    </div>
  </section>
</template>
