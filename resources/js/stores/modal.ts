import { defineStore } from 'pinia';

export const useModalStore = defineStore('modal', {
    state: () => ({
        current: null as string | null,
    }),
    actions: {
        open(name: string) {
            this.current = name;
        },
        close() {
            this.current = null;
        },
    },
});
