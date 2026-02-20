<script setup lang="ts">
import Modal from './Modal.vue';

defineProps<{
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    message: string;
}>();
</script>

<template>
    <Modal :is-open="isOpen" :title="title" size="sm" @close="onClose">
        <p>{{ message }}</p>
        <div class="mt-4 flex justify-end">
            <button type="button" class="btn-primary" @click="onClose">
                OK
            </button>
        </div>
    </Modal>
</template>
