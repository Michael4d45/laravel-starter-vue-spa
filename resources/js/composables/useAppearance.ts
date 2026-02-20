import { computed, onMounted, watch } from 'vue';
import { useAppearanceStore } from '@/stores/appearance';

function prefersDark(): boolean {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(mode: 'light' | 'dark' | 'system') {
    const isDark = mode === 'dark' || (mode === 'system' && prefersDark());
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

export function useAppearance() {
    const store = useAppearanceStore();

    onMounted(() => {
        applyTheme(store.mode);
    });

    watch(
        () => store.mode,
        (mode) => applyTheme(mode),
        { immediate: true },
    );

    return {
        mode: computed(() => store.mode),
        setMode: store.setMode,
    };
}
