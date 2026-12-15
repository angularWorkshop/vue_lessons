<script setup>
import { ref } from 'vue';

const props = defineProps({
  item: { type: Object, required: true },
  confirm: { type: Boolean, default: false },
});

const emit = defineEmits(['remove']);

const asking = ref(false);

function requestRemove() {
  if (props.confirm) {
    asking.value = true;
    return;
  }
  emit('remove', props.item.id);
}

function confirmRemove() {
  asking.value = false;
  emit('remove', props.item.id);
}
</script>

<template>
  <article class="item-card">
    <div class="item-title">
      <slot :item="item">{{ item.title }}</slot>
    </div>
    <div class="item-actions">
      <template v-if="asking">
        <span class="confirm-text">Sure?</span>
        <button class="yes" type="button" @click="confirmRemove">Yes</button>
        <button class="no" type="button" @click="asking = false">Cancel</button>
      </template>
      <slot v-else name="actions" :remove="requestRemove">
        <button class="remove" type="button" @click="requestRemove">Remove</button>
      </slot>
    </div>
  </article>
</template>

<style scoped>
.item-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 14px;
  background: white;
  border: 1px solid #dbeafe;
}

.item-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
