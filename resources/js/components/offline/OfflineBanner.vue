<script setup lang="ts">
import { useOnlineStatus } from '@/composables/useOnlineStatus';

const { isOnline } = useOnlineStatus();
</script>

<template>
    <div
        v-if="!isOnline"
        class="fixed inset-x-0 top-0 z-50 bg-(--warning) p-2 text-center text-sm text-white"
    >
        You are offline. Some features may be unavailable.
    </div>
</template>
