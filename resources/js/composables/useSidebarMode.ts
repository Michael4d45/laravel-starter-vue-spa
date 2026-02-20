import { computed } from 'vue';
import { useSidebarStore } from '@/stores/sidebar';

export function useSidebarMode() {
    const store = useSidebarStore();

    return {
        sidebarMode: computed(() => store.mode),
        isCompact: computed(() => store.mode === 'compact'),
        toggle: store.toggle,
        setMode: store.setMode,
    };
}
