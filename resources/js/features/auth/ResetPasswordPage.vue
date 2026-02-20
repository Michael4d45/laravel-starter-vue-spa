<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useOfflineBlock } from '@/composables/useOfflineBlock';
import { resetPassword } from '@/lib/api/client';
import { toast } from '@/lib/toast';

const route = useRoute();
const isSubmitted = ref(false);
const invalidLink = ref(false);
const password = ref('');
const passwordConfirmation = ref('');
const { isBlocked, blockReason } = useOfflineBlock();

const handleSubmit = async () => {
    if (isBlocked.value) {
        toast.warning({ message: blockReason.value || 'Offline' });
        return;
    }

    const email = route.params.email as string | undefined;
    const token = route.params.token as string | undefined;

    if (!email || !token) {
        invalidLink.value = true;
        return;
    }

    const result = await resetPassword({
        token,
        email,
        password: password.value,
        password_confirmation: passwordConfirmation.value,
    });
    if (result._tag === 'Success') {
        isSubmitted.value = true;
        return;
    }

    if (
        result._tag === 'ValidationError' &&
        (result.errors.token || result.errors.email)
    ) {
        invalidLink.value = true;
        return;
    }

    toast.error({ message: result.message });
};
</script>

<template>
    <div class="mx-auto max-w-md p-6">
        <div class="bg-card rounded-lg p-8 shadow-md">
            <h1 class="mb-6 text-center text-2xl font-bold">Reset Password</h1>
            <div
                v-if="isBlocked"
                class="border-danger bg-danger-light mb-6 rounded-lg border p-4"
            >
                <p class="text-danger">{{ blockReason }}</p>
            </div>
            <p v-if="invalidLink" class="text-secondary mb-6 text-center">
                The reset link is invalid or expired. Please request a new
                password reset.
            </p>
            <p v-if="isSubmitted" class="text-secondary mb-6 text-center">
                Your password has been reset successfully.
            </p>
            <form
                v-else-if="!invalidLink"
                class="space-y-4"
                @submit.prevent="handleSubmit"
            >
                <input
                    v-model="password"
                    type="password"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="New Password"
                />
                <input
                    v-model="passwordConfirmation"
                    type="password"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Confirm New Password"
                />
                <button
                    data-test="reset-password"
                    type="submit"
                    class="btn-primary w-full"
                    :disabled="isBlocked"
                >
                    Reset Password
                </button>
            </form>
            <div class="mt-6 text-center">
                <RouterLink
                    :to="invalidLink ? '/forgot-password' : '/login'"
                    class="text-primary font-medium"
                >
                    {{ invalidLink ? 'Request New Reset Link' : 'Go to Login' }}
                </RouterLink>
            </div>
        </div>
    </div>
</template>
