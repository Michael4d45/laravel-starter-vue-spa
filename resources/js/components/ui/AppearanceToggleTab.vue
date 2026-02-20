<script setup lang="ts">
import { Monitor, Moon, Sun } from 'lucide-vue-next';
import type { AppearanceMode } from '@/stores/appearance';
import { useAppearance } from '@/composables/useAppearance';

withDefaults(defineProps<{ showText?: boolean }>(), {
    showText: true,
});

const { mode, setMode } = useAppearance();

const tabs: { value: AppearanceMode; icon: typeof Sun; label: string }[] = [
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'dark', icon: Moon, label: 'Dark' },
    { value: 'system', icon: Monitor, label: 'System' },
];
</script>

<template>
    <div class="bg-secondary-bg inline-flex gap-1.5 rounded-lg p-1.5 md:gap-1 md:p-1">
        <button
            v-for="tab in tabs"
            :key="tab.value"
            type="button"
            class="h-auto w-auto flex-1 rounded-md border px-4 py-2 transition-colors md:px-3.5 md:py-1.5"
            :class="
                mode === tab.value
                    ? 'bg-card text-secondary border-transparent shadow-xs'
                    : 'text-muted border-transparent hover:bg-secondary-100 hover:text-secondary dark:hover:bg-secondary-800'
            "
            @click="setMode(tab.value)"
        >
            <div class="flex items-center justify-center">
                <component
                    :is="tab.icon"
                    class="h-6 w-6 shrink-0 md:h-5 md:w-5"
                    :class="mode === tab.value ? 'text-(--primary)' : 'text-muted'"
                />
                <span v-if="showText" class="ml-1.5 text-base md:text-sm">{{ tab.label }}</span>
                <span v-else class="sr-only">{{ tab.label }}</span>
            </div>
        </button>
    </div>
</template>