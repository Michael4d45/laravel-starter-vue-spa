<script setup lang="ts">
import { navigationSections } from '@/config/navigation';
import NavigationSection from './NavigationSection.vue';

defineProps<{ onItemClick?: () => void }>();
</script>

<template>
    <nav class="flex flex-1 flex-col">
        <ul role="list" class="flex flex-1 flex-col gap-y-8 md:gap-y-7">
            <NavigationSection
                v-for="section in navigationSections"
                :key="section.title"
                :section="section"
                :on-item-click="onItemClick"
            />
        </ul>
    </nav>
</template>
