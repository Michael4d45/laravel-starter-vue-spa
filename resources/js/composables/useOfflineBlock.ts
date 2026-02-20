import { computed } from 'vue';
import { useOnlineStatus } from '@/composables/useOnlineStatus';

export function useOfflineBlock() {
    const { isOnline } = useOnlineStatus();

    return {
        isBlocked: computed(() => !isOnline.value),
        blockReason: computed(() =>
            isOnline.value
                ? null
                : 'You are currently offline. This action requires an internet connection.',
        ),
    };
}
