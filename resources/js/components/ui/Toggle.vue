<script setup lang="ts">
defineEmits<{ toggle: [] }>()
</script>

<template>
  <button type="button" class="px-3 py-2 border rounded" @click="$emit('toggle')">
    <slot>Toggle</slot>
  </button>
</template>

