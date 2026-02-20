<script setup lang="ts">
withDefaults(
    defineProps<{
        isOpen: boolean;
        title?: string;
        size?: 'sm' | 'md' | 'lg' | 'xl';
        showCloseButton?: boolean;
    }>(),
    {
        size: 'md',
        showCloseButton: true,
    },
);

const emit = defineEmits<{ close: [] }>();

const sizeClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
};
</script>

<template>
    <Teleport to="body" v-if="isOpen">
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                class="absolute inset-0 bg-black/50 backdrop-blur-sm"
                @click="emit('close')"
            />
            <div
                class="bg-card relative w-full rounded-lg shadow-xl"
                :class="sizeClasses[size]"
            >
                <div
                    v-if="title || showCloseButton"
                    class="border-secondary flex items-center justify-between border-b p-6"
                >
                    <h2
                        v-if="title"
                        class="text-secondary text-lg font-semibold"
                    >
                        {{ title }}
                    </h2>
                    <button
                        v-if="showCloseButton"
                        type="button"
                        class="text-secondary hover:bg-secondary-bg rounded-md p-1"
                        @click="emit('close')"
                    >
                        ✕
                    </button>
                </div>
                <div class="p-6">
                    <slot />
                </div>
            </div>
        </div>
    </Teleport>
</template>
