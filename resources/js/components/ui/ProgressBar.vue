<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <div class="w-full h-2 bg-gray-200 rounded">
    <div class="h-2 bg-black rounded" :style="{ width: `${value}%` }" />
  </div>
</template>

