<script setup lang="ts">
withDefaults(
    defineProps<{
        kind?: 'icon' | 'full';
        width?: number;
        height?: number;
    }>(),
    {
        width: 200,
        height: 50,
    },
);
</script>

<template>
    <img
        :src="kind === 'icon' ? '/favicon.ico' : '/logo-full.png'"
        alt="App Logo"
        :width="width"
        :height="height"
        :style="{ width: `${width}px`, height: `${height}px` }"
    />
</template>
