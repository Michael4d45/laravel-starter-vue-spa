<script setup lang="ts">
import Modal from './Modal.vue';

withDefaults(
    defineProps<{
        isOpen: boolean;
        onClose: () => void;
        title?: string;
        message: string;
        confirmText?: string;
        cancelText?: string;
    }>(),
    {
        title: 'Confirm',
        confirmText: 'Yes',
        cancelText: 'No',
    },
);
defineEmits<{ confirm: []; cancel: [] }>();
</script>

<template>
    <Modal :is-open="isOpen" :title="title" size="sm" @close="onClose">
        <p>{{ message }}</p>
        <div class="mt-3 flex gap-2">
            <button
                type="button"
                class="btn-secondary"
                @click="$emit('cancel')"
            >
                {{ cancelText }}
            </button>
            <button type="button" class="btn-danger" @click="$emit('confirm')">
                {{ confirmText }}
            </button>
        </div>
    </Modal>
</template>
