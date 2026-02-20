<script setup lang="ts">
import RealtimeNotifications from '@/components/realtime/RealtimeNotifications.vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();
</script>

<template>
    <div v-if="!auth.isAuthenticated" class="mx-auto max-w-7xl">
        <div
            class="flex h-screen flex-col items-center justify-center text-center"
        >
            <h1 class="text-4xl">Welcome</h1>
            <p class="text-muted mt-4 text-lg">
                Get started by signing in or creating an account
            </p>
            <div class="mt-8 flex gap-4">
                <RouterLink to="/login" class="btn-primary px-6 py-3"
                    >Log in</RouterLink
                >
                <RouterLink to="/register" class="btn-secondary px-6 py-3"
                    >Sign up</RouterLink
                >
            </div>
        </div>
    </div>
    <div v-else class="container mx-auto space-y-8 px-4 py-8">
        <div>
            <h1>Welcome back, {{ auth.user?.name }}!</h1>
            <p class="text-muted mt-2">You're all set to get started.</p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <RouterLink
                to="/content"
                class="card block p-6 transition hover:shadow-lg"
            >
                <h2 class="mb-2 text-xl font-semibold">Content</h2>
                <p class="text-muted">Browse and explore content</p>
            </RouterLink>

            <RouterLink
                to="/profile"
                class="card block p-6 transition hover:shadow-lg"
            >
                <h2 class="mb-2 text-xl font-semibold">Profile</h2>
                <p class="text-muted">Manage your account settings</p>
            </RouterLink>
        </div>

        <RealtimeNotifications />
    </div>
</template>
