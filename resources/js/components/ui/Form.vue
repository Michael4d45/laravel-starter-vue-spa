<script setup lang="ts">
defineEmits<{ submit: [] }>()
</script>

<template>
  <form class="space-y-3" @submit.prevent="$emit('submit')"><slot /></form>
</template>

