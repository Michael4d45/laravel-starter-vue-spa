<script setup lang="ts">
withDefaults(defineProps<{ label: string; type?: string }>(), {
  type: 'text'
})
</script>

<template>
  <label class="block">
    <span class="text-sm">{{ label }}</span>
    <input class="mt-1 border rounded p-2 w-full" :type="type" />
  </label>
</template>

