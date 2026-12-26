<script setup lang="ts">
import { useNotificationsChannel } from '@/composables/useNotificationsChannel';
import { usePresenceChannel } from '@/composables/usePresenceChannel';
import { RealtimeMessageDataSchema } from '@/schemas/App/Data/Events/RealtimeMessageData';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

const notifications = useNotificationsChannel(
    () => auth.isAuthenticated && !!auth.user,
    () => (auth.user ? `App.Models.User.${auth.user.id}` : ''),
    RealtimeMessageDataSchema,
);

const presence = usePresenceChannel(
    () => auth.isAuthenticated,
    () => 'online',
);

const messages = notifications.messages;
const clearMessages = notifications.clearMessages;
const connected = presence.connected;
</script>

<template>
    <div
        class="bg-card rounded-lg p-4 shadow-md"
        data-test="realtime-notifications"
    >
        <div class="mb-3 flex items-center justify-between">
            <h3 class="font-semibold">Real-time Updates</h3>
            <span
                class="text-sm"
                :class="connected ? 'text-success' : 'text-error'"
            >
                {{ connected ? 'Connected' : 'Disconnected' }}
            </span>
        </div>

        <div v-if="messages.length > 0" class="space-y-2">
            <div class="flex items-center justify-between">
                <span class="text-secondary text-sm"
                    >{{ messages.length }} message(s)</span
                >
                <button
                    type="button"
                    class="text-secondary hover:text-primary text-sm"
                    @click="clearMessages"
                >
                    Clear
                </button>
            </div>
            <ul class="space-y-1" data-test="realtime-messages">
                <li
                    v-for="(msg, idx) in messages"
                    :key="idx"
                    class="bg-primary/5 rounded p-2 text-sm"
                    data-test="realtime-message"
                >
                    <span class="font-medium">{{ (msg as any).message }}</span>
                </li>
            </ul>
        </div>
        <p v-else class="text-secondary text-sm" data-test="no-messages">
            No real-time messages yet.
        </p>
    </div>
</template>
