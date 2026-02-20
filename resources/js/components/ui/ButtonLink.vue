<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <RouterLink :to="to" class="px-3 py-2 rounded border inline-block"><slot /></RouterLink>
</template>

