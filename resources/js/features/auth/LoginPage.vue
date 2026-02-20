<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useOfflineBlock } from '@/composables/useOfflineBlock';
import { toast } from '@/lib/toast';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();
const { isBlocked, blockReason } = useOfflineBlock();

const email = ref('');
const password = ref('');
const remember = ref(false);

const handleSubmit = async () => {
    if (isBlocked.value) {
        toast.warning({ message: blockReason.value || 'Offline' });
        return;
    }

    const result = await auth.login({
        email: email.value,
        password: password.value,
        remember: remember.value,
    });

    if (result._tag === 'Success') {
        await router.push('/');
        return;
    }

    if (result._tag === 'ValidationError') {
        toast.error({ message: result.message });
        return;
    }

    toast.error({ message: result.message });
};
</script>

<template>
    <div class="mx-auto max-w-md p-6">
        <div class="bg-card rounded-lg p-8 shadow-md">
            <h1 class="mb-6 text-center text-2xl font-bold">Login</h1>
            <div
                v-if="isBlocked"
                class="border-danger bg-danger-light mb-6 rounded-lg border p-4"
            >
                <p class="text-danger">{{ blockReason }}</p>
            </div>

            <form class="space-y-4" @submit.prevent="handleSubmit">
                <input
                    v-model="email"
                    type="email"
                    name="email"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Email"
                />
                <input
                    v-model="password"
                    type="password"
                    name="password"
                    required
                    class="w-full rounded-md border px-3 py-2"
                    placeholder="Password"
                />
                <label class="inline-flex items-center gap-2 text-sm">
                    <input v-model="remember" type="checkbox" name="remember" />
                    Remember me
                </label>
                <RouterLink
                    to="/forgot-password"
                    class="text-primary block text-right text-sm font-medium"
                    >Forgot password?</RouterLink
                >
                <button
                    data-test="login"
                    type="submit"
                    class="btn-primary w-full"
                    :disabled="auth.isLoading || isBlocked"
                >
                    {{ auth.isLoading ? 'Logging in...' : 'Login' }}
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
                        @click="auth.googleLogin(false, remember)"
                    >
                        Continue with Google
                    </button>
                </div>
            </div>

            <div class="mt-6 text-center text-sm">
                Don't have an account?
                <RouterLink to="/register" class="text-primary font-medium">
                    Sign up
                </RouterLink>
            </div>
        </div>
    </div>
</template>
