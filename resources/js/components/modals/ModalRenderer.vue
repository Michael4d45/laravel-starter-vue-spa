<script setup lang="ts">
import { computed } from 'vue';
import { setModal, useModal } from '@/lib/modal';
import AlertModal from './AlertModal.vue';
import ConfirmModal from './ConfirmModal.vue';

const modalRef = useModal();
const modalValue = computed(() => modalRef.value);

const handleClose = () => {
    if (modalValue.value?.type === 'confirm') {
        modalValue.value.resolve(false);
    }
    setModal(null);
};

const handleConfirm = () => {
    if (modalValue.value?.type === 'confirm') {
        modalValue.value.resolve(true);
    }
    setModal(null);
};
</script>

<template>
    <AlertModal
        v-if="modalValue?.type === 'alert'"
        :is-open="true"
        :on-close="handleClose"
        :title="modalValue.options.title"
        :message="modalValue.options.message"
    />
    <ConfirmModal
        v-else-if="modalValue?.type === 'confirm'"
        :is-open="true"
        :on-close="handleClose"
        :title="modalValue.options.title"
        :message="modalValue.options.message"
        :confirm-text="modalValue.options.confirmText"
        :cancel-text="modalValue.options.cancelText"
        @confirm="handleConfirm"
        @cancel="handleClose"
    />
</template>
