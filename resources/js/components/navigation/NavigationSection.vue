<script setup lang="ts">
import type { NavigationSection as NavigationSectionType } from '@/config/navigation';
import NavigationItem from './NavigationItem.vue';

defineProps<{ section: NavigationSectionType; onItemClick?: () => void }>();
</script>

<template>
    <li>
        <div class="text-muted text-xs leading-6 font-semibold">
            {{ section.title }}
        </div>
        <ul role="list" class="-mx-2 mt-2 space-y-2 md:space-y-1">
            <NavigationItem
                v-for="item in section.items"
                :key="item.href"
                :href="item.href"
                :label="item.label"
                :icon="item.icon"
                :on-item-click="onItemClick"
            />
        </ul>
    </li>
</template>
