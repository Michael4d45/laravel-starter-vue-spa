<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next';
import { ref } from 'vue';
import Logo from '@/components/layout/Logo.vue';
import UserActions from '@/components/layout/UserActions.vue';
import NavigationList from '@/components/navigation/NavigationList.vue';

const sidebarOpen = ref(false);
</script>

<template>
    <div
        class="border-secondary bg-card sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8"
    >
        <button
            type="button"
            class="text-secondary -m-2.5 p-2.5 lg:hidden"
            @click="sidebarOpen = true"
        >
            <span class="sr-only">Open sidebar</span>
            <Menu class="h-6 w-6" />
        </button>
        <div class="border-secondary bg-secondary h-6 w-px lg:hidden" />
        <div class="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div class="flex items-center gap-x-4 lg:gap-x-6">
                <Logo :width="100" :height="25" />
            </div>
        </div>
    </div>

    <div v-if="sidebarOpen" class="relative z-50 lg:hidden">
        <div
            class="fixed inset-0 bg-secondary-900/80"
            @click="sidebarOpen = false"
        />
        <div class="fixed inset-0 flex">
            <div
                class="relative mr-16 flex w-full max-w-xs flex-1"
            >
                <div class="absolute top-0 left-full flex w-16 justify-center pt-5">
                    <button
                        type="button"
                        class="-m-2.5 p-2.5"
                        @click="sidebarOpen = false"
                    >
                        <span class="sr-only">Close sidebar</span>
                        <X class="h-6 w-6 text-white" />
                    </button>
                </div>

                <div
                    class="bg-card flex grow flex-col gap-y-5 overflow-y-auto px-6 pb-4"
                >
                    <div class="flex h-16 shrink-0 items-center">
                        <RouterLink
                            to="/"
                            class="flex items-center"
                            @click="sidebarOpen = false"
                        >
                            <Logo />
                        </RouterLink>
                    </div>
                    <NavigationList :on-item-click="() => (sidebarOpen = false)" />
                    <UserActions :on-item-click="() => (sidebarOpen = false)" />
                </div>
            </div>
        </div>
    </div>
</template>
