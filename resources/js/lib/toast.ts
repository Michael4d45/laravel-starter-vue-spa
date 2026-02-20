import { ref } from 'vue';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type ToastPosition =
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right';

export interface ToastOptions {
    title?: string;
    message: string;
    timeout?: number;
}

export interface ToastItem {
    id: number;
    type: ToastType;
    title?: string;
    message: string;
    timeout: number;
}

const DEFAULT_TIMEOUT = 4000;

const currentToasts = ref<ToastItem[]>([]);
const toastTimers = new Map<number, ReturnType<typeof setTimeout>>();

let nextToastId = 1;

function addToast(type: ToastType, options: ToastOptions): number {
    const id = nextToastId++;
    const timeout = options.timeout ?? DEFAULT_TIMEOUT;

    currentToasts.value = [
        ...currentToasts.value,
        {
            id,
            type,
            title: options.title,
            message: options.message,
            timeout,
        },
    ];

    if (timeout > 0) {
        const timer = setTimeout(() => {
            dismissToast(id);
        }, timeout);
        toastTimers.set(id, timer);
    }

    return id;
}

export function dismissToast(id: number): void {
    const timer = toastTimers.get(id);
    if (timer) {
        clearTimeout(timer);
        toastTimers.delete(id);
    }

    currentToasts.value = currentToasts.value.filter((toast) => toast.id !== id);
}

export function clearToasts(): void {
    for (const timer of toastTimers.values()) {
        clearTimeout(timer);
    }
    toastTimers.clear();
    currentToasts.value = [];
}

export const toast = {
    show: (type: ToastType, options: ToastOptions): number => {
        return addToast(type, options);
    },
    success: (options: ToastOptions): number => {
        return addToast('success', options);
    },
    error: (options: ToastOptions): number => {
        return addToast('error', options);
    },
    warning: (options: ToastOptions): number => {
        return addToast('warning', options);
    },
    info: (options: ToastOptions): number => {
        return addToast('info', options);
    },
    dismiss: (id: number): void => {
        dismissToast(id);
    },
    clear: (): void => {
        clearToasts();
    },
};

export function useToasts() {
    return currentToasts;
}