<script setup>
import { inject } from 'vue';

const props = defineProps({
  field: String,
  label: String,
});

const group = inject('form-group');
</script>

<template>
  <label class="stack">
    {{ label }}
    <input
      :placeholder="label"
      :value="group.values[props.field]"
      @input="group.update(props.field, $event.target.value)"
    />
  </label>
</template>
