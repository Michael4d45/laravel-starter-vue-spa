import { defineStore } from 'pinia';

export type AppearanceMode = 'light' | 'dark' | 'system';

export const useAppearanceStore = defineStore('appearance', {
    state: () => ({
        mode:
            (localStorage.getItem('appearance') as AppearanceMode | null) ??
            'system',
    }),
    actions: {
        setMode(mode: AppearanceMode): void {
            this.mode = mode;
            localStorage.setItem('appearance', mode);
            const maxAge = 365 * 24 * 60 * 60;
            document.cookie = `appearance=${mode};path=/;max-age=${maxAge};SameSite=Lax`;
        },
    },
});
