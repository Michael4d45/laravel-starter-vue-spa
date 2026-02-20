import { ref } from 'vue';

export interface AlertOptions {
    title?: string;
    message: string;
}

export interface ConfirmOptions {
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
}

export type ModalState =
    | { type: 'alert'; options: AlertOptions }
    | {
          type: 'confirm';
          options: ConfirmOptions;
          resolve: (value: boolean) => void;
      }
    | null;

const currentModal = ref<ModalState>(null);

export function setModal(modal: ModalState) {
    currentModal.value = modal;
}

export const modal = {
    alert: (opts: AlertOptions) => {
        if (currentModal.value) {
            return;
        }
        setModal({
            type: 'alert',
            options: {
                title: 'Alert',
                ...opts,
            },
        });
    },

    confirm: (opts: ConfirmOptions): Promise<boolean> => {
        if (currentModal.value) {
            return Promise.reject(new Error('Modal already open'));
        }

        return new Promise((resolve) => {
            setModal({
                type: 'confirm',
                options: {
                    confirmText: 'Confirm',
                    cancelText: 'Cancel',
                    ...opts,
                },
                resolve,
            });
        });
    },
};

export function useModal() {
    return currentModal;
}
