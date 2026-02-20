<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useOfflineBlock } from '@/composables/useOfflineBlock';
import { toast } from '@/lib/toast';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();
const { isBlocked, blockReason } = useOfflineBlock();

const name = ref('');
const email = ref('');
const password = ref('');
const passwordConfirmation = ref('');

const handleSubmit = async () => {
    if (isBlocked.value) {
        toast.warning({ message: blockReason.value || 'Offline' });
        return;
    }

    if (password.value.length < 8) {
        toast.error({ message: 'Password must be at least 8 characters' });
        return;
    }
    if (password.value !== passwordConfirmation.value) {
        toast.error({ message: 'Passwords do not match' });
        return;
    }

    const result = await auth.register({
        name: name.value,
        email: email.value,
        password: password.value,
        password_confirmation: passwordConfirmation.value,
    });

    if (result._tag === 'Success') {
        await router.push('/');
        return;
    }
    toast.error({ message: result.message });
};
</script>

<template>
    <div class="mx-auto max-w-md p-6">
        <div class="bg-card rounded-lg p-8 shadow-md">
            <h1 class="mb-6 text-center text-2xl font-bold">Create Account</h1>
            <div
                v-if="isBlocked"
                class="border-danger bg-danger-light mb-6 rounded-lg border p-4"
            >
                <p class="text-danger">{{ blockReason }}</p>
            </div>
            <form class="space-y-4" @submit.prevent="handleSubmit">
                <input
                    v-model="name"
                    type="text"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Full Name"
                />
                <input
                    v-model="email"
                    type="email"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Email"
                />
                <input
                    v-model="password"
                    type="password"
                    required
                    minlength="8"
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Password"
                />
                <input
                    v-model="passwordConfirmation"
                    type="password"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Confirm Password"
                />
                <button
                    data-test="create-account"
                    type="submit"
                    class="btn-primary w-full"
                    :disabled="auth.isLoading || isBlocked"
                >
                    {{
                        auth.isLoading
                            ? 'Creating Account...'
                            : 'Create Account'
                    }}
                </button>
            </form>

            <div class="mt-6">
                <div class="relative">
                    <div class="absolute inset-0 flex items-center">
                        <div class="border-secondary w-full border-t" />
                    </div>
                    <div class="relative flex justify-center text-sm">
                        <span class="bg-card text-secondary px-2">Or</span>
                    </div>
                </div>

                <div class="mt-6">
                    <button
                        type="button"
                        class="btn-outline flex w-full items-center justify-center gap-2"
                        :disabled="auth.isLoading || isBlocked"
                        @click="auth.googleLogin()"
                    >
                        Continue with Google
                    </button>
                </div>
            </div>

            <div class="mt-6 text-center text-sm">
                Already have an account?
                <RouterLink to="/login" class="text-primary font-medium">
                    Sign in
                </RouterLink>
            </div>
        </div>
    </div>
</template>
