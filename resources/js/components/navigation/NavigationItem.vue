<script setup lang="ts">
import type { Component } from 'vue';
import { useSidebarMode } from '@/composables/useSidebarMode';

const { isCompact } = useSidebarMode();

defineProps<{
    label: string;
    href: string;
    icon: Component;
    onItemClick?: () => void;
}>();
</script>

<template>
    <li>
        <RouterLink
            :to="href"
            class="nav-item group flex gap-x-3 rounded-md p-3 text-base leading-6 font-semibold md:p-2 md:text-sm"
            @click="onItemClick?.()"
        >
            <component
                :is="icon"
                class="h-7 w-7 shrink-0 text-primary-500 transition-colors group-hover:text-primary-600 md:h-6 md:w-6 dark:text-primary-400 dark:group-hover:text-primary-300"
            />
            <span v-if="!isCompact">{{ label }}</span>
        </RouterLink>
    </li>
</template>
