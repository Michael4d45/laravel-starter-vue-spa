<script setup lang="ts">
const reload = () => window.location.reload();
</script>

<template>
    <div class="bg-primary flex min-h-screen items-center justify-center">
        <div
            class="bg-card w-full max-w-md rounded-lg p-8 text-center shadow-lg"
        >
            <h1 class="text-secondary mb-4 text-2xl font-semibold">
                Something went wrong
            </h1>
            <p class="text-secondary mb-6">An unexpected error occurred.</p>
            <div class="space-x-4">
                <RouterLink to="/"
                    ><button class="btn-primary">Go Home</button></RouterLink
                >
                <button class="btn-secondary" @click="reload">Try Again</button>
            </div>
        </div>
    </div>
</template>
