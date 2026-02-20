<script setup lang="ts">
import Logo from '@/components/layout/Logo.vue';
import UserActions from '@/components/layout/UserActions.vue';
import NavigationList from '@/components/navigation/NavigationList.vue';
import { useSidebarMode } from '@/composables/useSidebarMode';

const { isCompact } = useSidebarMode();
</script>

<template>
    <aside
        class="hidden md:fixed md:inset-y-0 md:z-50 md:flex md:flex-col"
        :class="isCompact ? 'md:w-20' : 'md:w-64'"
    >
        <div
            class="border-secondary bg-card flex grow flex-col gap-y-5 overflow-x-hidden overflow-y-auto border-r pb-4"
            :class="isCompact ? 'px-3' : 'px-6'"
        >
            <div
                class="flex h-16 shrink-0 items-center"
                :class="isCompact && 'justify-center'"
            >
                <RouterLink to="/" class="flex items-center">
                    <Logo
                        :kind="isCompact ? 'icon' : 'full'"
                        :width="isCompact ? 36 : 200"
                        :height="isCompact ? 36 : 50"
                    />
                </RouterLink>
            </div>
            <NavigationList />
            <UserActions />
        </div>
    </aside>
</template>
