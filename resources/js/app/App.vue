<script setup lang="ts">
import Header from '@/components/layout/Header.vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import ModalRenderer from '@/components/modals/ModalRenderer.vue';
import ToastRenderer from '@/components/modals/ToastRenderer.vue';
import OfflineBanner from '@/components/offline/OfflineBanner.vue';
import GlobalRealtimeListener from '@/components/realtime/GlobalRealtimeListener.vue';
import { useSidebarMode } from '@/composables/useSidebarMode';

const { isCompact } = useSidebarMode();
</script>

<template>
    <div class="bg-primary flex h-screen flex-col">
        <OfflineBanner />
        <GlobalRealtimeListener />
        <Sidebar />

        <div class="md:hidden">
            <Header />
        </div>

        <main
            class="min-h-0 flex-1"
            :class="isCompact ? 'md:pl-20' : 'md:pl-64'"
        >
            <ModalRenderer />
            <ToastRenderer position="top-right" />
            <router-view />
        </main>
    </div>
</template>
