<script setup lang="ts">
import { useOnlineStatus } from '@/composables/useOnlineStatus';

withDefaults(
    defineProps<{
        requiresOnline?: boolean;
    }>(),
    {
        requiresOnline: false,
    },
);

const { isOnline } = useOnlineStatus();
</script>

<template>
    <div
        v-if="requiresOnline && !isOnline"
        class="text-secondary p-4 text-center"
    >
        You need to be online to access this feature.
    </div>
    <slot v-else />
</template>
