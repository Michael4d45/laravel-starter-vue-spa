<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useOfflineBlock } from '@/composables/useOfflineBlock';
import { showContent } from '@/lib/api/client';
import { toast } from '@/lib/toast';
import type { ContentData } from '@/schemas/App/Data/Models/ContentData';

const content = ref<readonly ContentData[]>([]);
const { isBlocked, blockReason } = useOfflineBlock();

const loadContent = async () => {
    const result = await showContent();
    if (result._tag === 'Success') {
        content.value = result.data.content;
        return;
    }
    toast.error({ message: result.message });
};

const handleCreateContent = () => {
    if (isBlocked.value) {
        toast.warning({
            message: blockReason.value || 'Cannot create content while offline',
        });
        return;
    }
    toast.success({
        message: 'Content created successfully (online simulation)!',
    });
};

onMounted(() => {
    void loadContent();
});
</script>

<template>
    <div class="mx-auto max-w-4xl p-6">
        <div class="mb-8 flex items-center justify-between">
            <h1 class="text-3xl font-bold">Content List</h1>
            <RouterLink to="/"
                ><button class="btn-secondary">Back to Home</button></RouterLink
            >
        </div>

        <div class="mb-6 flex gap-4">
            <button
                class="btn-primary"
                :disabled="isBlocked"
                @click="loadContent"
            >
                {{ isBlocked ? 'Refresh (Offline)' : 'Refresh Content' }}
            </button>
            <button class="btn-primary" @click="handleCreateContent">
                Create New Content
            </button>
        </div>

        <div
            v-if="content.length > 0"
            class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
            <div
                v-for="item in content"
                :key="item.id"
                class="bg-card rounded-lg p-6 shadow-md"
            >
                <h2 class="mb-2 text-xl font-semibold">{{ item.title }}</h2>
                <p class="text-secondary">{{ item.body }}</p>
            </div>
        </div>
        <div v-else class="bg-card rounded-lg p-8 text-center shadow-md">
            <p class="text-secondary mb-4">
                No content available.
                <span v-if="isBlocked">
                    Check your connection to fetch new content.</span
                >
            </p>
        </div>
    </div>
</template>
