<script setup lang="ts">
import { X } from 'lucide-vue-next';
import { computed } from 'vue';
import {
    dismissToast,
    type ToastPosition,
    type ToastType,
    useToasts,
} from '@/lib/toast';

const props = withDefaults(
    defineProps<{
        position?: ToastPosition;
    }>(),
    {
        position: 'top-right',
    },
);

const toastsRef = useToasts();
const toastList = computed(() => toastsRef.value);

const positionClass = computed(() => {
    if (props.position === 'top-left') {
        return 'top-0 left-0 items-start';
    }

    if (props.position === 'bottom-left') {
        return 'bottom-0 left-0 items-start';
    }

    if (props.position === 'bottom-right') {
        return 'right-0 bottom-0 items-end';
    }

    return 'top-0 right-0 items-end';
});

const toneClassMap: Record<ToastType, string> = {
    success: 'border-success bg-success-50 dark:bg-success-950/40',
    error: 'border-danger bg-danger-50 dark:bg-danger-950/40',
    warning: 'border-warning bg-warning-50 dark:bg-warning-950/40',
    info: 'border-info bg-info-50 dark:bg-info-950/40',
};
</script>

<template>
    <div
        class="pointer-events-none fixed z-50 flex w-full max-w-sm flex-col gap-2 p-4"
        :class="positionClass"
    >
        <article
            v-for="toast in toastList"
            :key="toast.id"
            class="pointer-events-auto rounded-md border p-3 shadow-sm"
            :class="toneClassMap[toast.type]"
        >
            <div class="flex items-start gap-2">
                <div class="min-w-0 flex-1">
                    <p class="text-secondary text-sm">{{ toast.message }}</p>
                </div>
                <button
                    type="button"
                    class="text-secondary hover:bg-secondary-bg shrink-0 rounded p-1 transition-colors"
                    aria-label="Dismiss toast"
                    @click="dismissToast(toast.id)"
                >
                    <span class="sr-only">Dismiss toast</span>
                    <X class="h-4 w-4" />
                </button>
            </div>
        </article>
    </div>
</template>
