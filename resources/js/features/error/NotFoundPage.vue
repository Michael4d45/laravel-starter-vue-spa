<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const handleGoBack = async () => {
    if (window.history.length > 1) {
        await router.back();
    } else {
        await router.push('/');
    }
};
</script>

<template>
    <div class="bg-primary flex min-h-screen items-center justify-center">
        <div class="w-full max-w-md text-center">
            <div class="mb-8">
                <h1 class="text-secondary mb-4 text-6xl font-bold">404</h1>
                <h2 class="text-secondary mb-4 text-2xl font-semibold">
                    Page Not Found
                </h2>
                <p class="text-secondary">
                    Sorry, the page you are looking for could not be found.
                </p>
            </div>
            <div class="space-y-4">
                <RouterLink to="/" class="block"
                    ><button class="btn-primary w-full" data-test="go-home">
                        Go Home
                    </button></RouterLink
                >
                <button class="btn-secondary w-full" @click="handleGoBack">
                    Go Back
                </button>
            </div>
        </div>
    </div>
</template>
