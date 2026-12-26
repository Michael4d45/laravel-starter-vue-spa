<script setup lang="ts">
import { watch } from 'vue';
import { useNotificationsChannel } from '@/composables/useNotificationsChannel';
import { toast } from '@/lib/toast';
import { RealtimeMessageDataSchema } from '@/schemas/App/Data/Events/RealtimeMessageData';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

const notifications = useNotificationsChannel(
    () => auth.isAuthenticated && !!auth.user,
    () => (auth.user ? `App.Models.User.${auth.user.id}` : ''),
    RealtimeMessageDataSchema,
);

watch(
    () => notifications.messages.value.length,
    (next, prev) => {
        if (next > prev && prev >= 0) {
            const message = notifications.messages.value[next - 1] as any;
            if (message?.message) {
                toast.info({ message: message.message });
            }
        }
    },
);
</script>

<template>
    <div class="hidden" />
</template>
