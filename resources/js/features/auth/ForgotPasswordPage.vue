<script setup lang="ts">
import { ref } from 'vue';
import { useOfflineBlock } from '@/composables/useOfflineBlock';
import { sendPasswordResetLink } from '@/lib/api/client';
import { toast } from '@/lib/toast';

const email = ref('');
const isSubmitted = ref(false);
const { isBlocked, blockReason } = useOfflineBlock();

const handleSubmit = async () => {
    if (isBlocked.value) {
        toast.warning({ message: blockReason.value || 'Offline' });
        return;
    }
    const result = await sendPasswordResetLink(email.value);
    if (result._tag === 'Success') {
        isSubmitted.value = true;
        return;
    }
    toast.error({ message: result.message });
};
</script>

<template>
    <div class="mx-auto max-w-md p-6">
        <div class="bg-card rounded-lg p-8 shadow-md">
            <h1 class="mb-6 text-center text-2xl font-bold">Forgot Password</h1>
            <div
                v-if="isBlocked"
                class="border-danger bg-danger-light mb-6 rounded-lg border p-4"
            >
                <p class="text-danger">{{ blockReason }}</p>
            </div>
            <p v-if="isSubmitted" class="text-secondary mb-6 text-center">
                If an account exists with that email, a password reset link has
                been sent.
            </p>
            <form v-else class="space-y-4" @submit.prevent="handleSubmit">
                <input
                    v-model="email"
                    type="email"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Email"
                />
                <button
                    data-test="send-reset-link"
                    type="submit"
                    class="btn-primary w-full"
                    :disabled="isBlocked"
                >
                    Send Reset Link
                </button>
            </form>
            <div class="mt-6 text-center">
                <RouterLink to="/login" class="text-primary font-medium"
                    >Back to Login</RouterLink
                >
            </div>
        </div>
    </div>
</template>
