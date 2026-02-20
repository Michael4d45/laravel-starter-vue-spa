import { Schema } from 'effect';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { echoManager } from '@/lib/echoManager';

export function useNotificationsChannel<A, R>(
    enabled: () => boolean,
    channelName: () => string,
    schema: Schema.Schema<A, R>,
    eventName = 'TestRealtimeEvent',
) {
    const messages = ref<A[]>([]);
    let callback: ((data: unknown) => void) | null = null;

    const subscribe = () => {
        if (!enabled() || !channelName()) {
            return;
        }

        callback = (data: unknown) => {
            const result = Schema.decodeUnknownEither(schema)(data);
            if (result._tag === 'Right') {
                (messages.value as A[]).push(result.right as A);
            }
        };

        echoManager.subscribeNotifications(channelName(), eventName, callback);
    };

    const unsubscribe = () => {
        if (!callback || !channelName()) {
            return;
        }
        echoManager.unsubscribeNotifications(
            channelName(),
            eventName,
            callback,
        );
        callback = null;
    };

    const clearMessages = () => {
        messages.value = [];
    };

    onMounted(subscribe);
    watch([enabled, channelName], () => {
        unsubscribe();
        subscribe();
    });
    onBeforeUnmount(unsubscribe);

    return { messages, clearMessages, subscribe, unsubscribe };
}
