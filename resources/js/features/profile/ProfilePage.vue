<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { resendVerificationEmail } from '@/lib/api/client';
import { toast } from '@/lib/toast';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
const router = useRouter();
const isResendingVerification = ref(false);

const handleLogout = async () => {
    const result = await auth.logout();
    if (result._tag === 'Success') {
        await router.push('/');
    } else {
        toast.error({ message: result.message });
    }
};

const handleDisconnectGoogle = async () => {
    const result = await auth.disconnectGoogle();
    if (result._tag !== 'Success') {
        toast.error({ message: result.message });
    }
};

const handleResendVerification = async () => {
    isResendingVerification.value = true;
    const result = await resendVerificationEmail();
    if (result._tag === 'Success') {
        toast.success({ message: 'Verification link sent!' });
    } else {
        toast.error({
            message: result.message || 'Failed to send verification link',
        });
    }
    isResendingVerification.value = false;
};
</script>

<template>
    <div class="container mx-auto max-w-md px-4 py-8">
        <div class="bg-card rounded-lg p-8 shadow-md">
            <h1 class="mb-6 text-2xl font-bold">Profile</h1>

            <div class="space-y-4">
                <div>
                    <label class="text-secondary block text-sm font-medium"
                        >Name</label
                    >
                    <p class="text-secondary mt-1">{{ auth.user?.name }}</p>
                </div>

                <div>
                    <label class="text-secondary block text-sm font-medium"
                        >Email</label
                    >
                    <p class="text-secondary mt-1">{{ auth.user?.email }}</p>
                    <div
                        v-if="auth.user && !auth.user.email_verified_at"
                        class="mt-2 rounded-md bg-warning-50 p-3 dark:bg-warning-900/30"
                    >
                        <div class="flex flex-col gap-2">
                            <p
                                class="text-sm text-warning-700 dark:text-warning-200"
                            >
                                Your email address is unverified.
                            </p>
                            <button
                                type="button"
                                class="btn-outline w-fit text-xs"
                                :disabled="isResendingVerification"
                                @click="handleResendVerification"
                            >
                                {{
                                    isResendingVerification
                                        ? 'Sending...'
                                        : 'Resend Verification Email'
                                }}
                            </button>
                        </div>
                    </div>
                </div>

                <div class="border-t pt-4">
                    <label class="text-secondary mb-2 block text-sm font-medium"
                        >Google Account</label
                    >
                    <div
                        v-if="auth.user?.verified_google_email"
                        class="flex flex-col gap-2"
                    >
                        <p class="text-success text-sm">Connected</p>
                        <p class="text-secondary text-xs">
                            {{ auth.user.verified_google_email }}
                        </p>
                        <button
                            type="button"
                            class="btn-outline text-danger"
                            @click="handleDisconnectGoogle"
                        >
                            Disconnect
                        </button>
                    </div>
                    <div v-else>
                        <p class="text-secondary mb-2 text-sm">
                            Connect your Google account for easier login
                        </p>
                        <button
                            type="button"
                            class="btn-outline"
                            @click="auth.googleLogin()"
                        >
                            Connect Google Account
                        </button>
                    </div>
                </div>
            </div>

            <div class="mt-6">
                <button
                    data-test="profile-logout"
                    class="btn-danger w-full"
                    @click="handleLogout"
                >
                    Sign Out
                </button>
            </div>
        </div>
    </div>
</template>
