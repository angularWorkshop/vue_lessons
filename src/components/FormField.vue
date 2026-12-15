<script setup>
const props = defineProps({
  field: String,
  label: String,
});

// TODO: take values and update from the nearest FormGroup.
const group = { values: {}, update() {} };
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
