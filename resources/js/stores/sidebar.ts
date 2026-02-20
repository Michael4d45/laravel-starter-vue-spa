import { defineStore } from 'pinia';

export const useSidebarStore = defineStore('sidebar', {
    state: () => ({
        mode:
            (localStorage.getItem('sidebarMode') as
                | 'expanded'
                | 'compact'
                | null) ?? 'expanded',
    }),
    actions: {
        toggle(): void {
            this.mode = this.mode === 'compact' ? 'expanded' : 'compact';
            localStorage.setItem('sidebarMode', this.mode);
        },
        setMode(value: 'expanded' | 'compact'): void {
            this.mode = value;
            localStorage.setItem('sidebarMode', this.mode);
        },
    },
});
