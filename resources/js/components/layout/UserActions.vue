<script setup lang="ts">
import {
    LogIn,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
    Shield,
    User,
    UserPlus,
} from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import AppearanceToggleTab from '@/components/ui/AppearanceToggleTab.vue';
import { useSidebarMode } from '@/composables/useSidebarMode';
import { modal } from '@/lib/modal';
import { useAuthStore } from '@/stores/auth';

const props = defineProps<{ onItemClick?: () => void }>();

const auth = useAuthStore();
const sidebar = useSidebarMode();
const router = useRouter();

const { isCompact, toggle } = sidebar;

const handleLogout = async () => {
    const result = await auth.logout();
    if (result._tag === 'Success') {
        await router.push('/');
        props.onItemClick?.();
    } else {
        modal.alert({ message: result.message });
    }
};

const handleSidebarToggle = () => {
    toggle();
    props.onItemClick?.();
};
</script>

<template>
    <div class="flex flex-col gap-y-4">
        <div class="flex flex-col gap-y-3 md:gap-y-2">
            <a
                v-if="auth.user?.is_admin"
                href="/admin"
                class="nav-item flex items-center gap-x-3 rounded-md p-3 text-base font-semibold md:p-2 md:text-sm"
                @click="props.onItemClick?.()"
            >
                <Shield
                    class="h-6 w-6 shrink-0 text-primary-500 md:h-5 md:w-5"
                />
                <span v-if="!isCompact">Admin Panel</span>
            </a>
            <RouterLink
                v-if="auth.user && !auth.user.is_guest"
                to="/profile"
                class="nav-item flex items-center gap-x-3 rounded-md p-3 text-base font-semibold md:p-2 md:text-sm"
                @click="props.onItemClick?.()"
            >
                <User class="h-6 w-6 shrink-0 text-primary-500 md:h-5 md:w-5" />
                <span v-if="!isCompact">{{ auth.user.name ?? 'Profile' }}</span>
            </RouterLink>
            <RouterLink
                v-if="auth.isGuest"
                to="/login"
                class="nav-item flex items-center gap-x-3 rounded-md p-3 text-base font-semibold md:p-2 md:text-sm"
                @click="props.onItemClick?.()"
            >
                <LogIn
                    class="h-6 w-6 shrink-0 text-primary-500 md:h-5 md:w-5"
                />
                <span v-if="!isCompact">Log in</span>
            </RouterLink>
            <RouterLink
                v-if="auth.isGuest"
                to="/register"
                class="nav-item flex items-center gap-x-3 rounded-md p-3 text-base font-semibold md:p-2 md:text-sm"
                @click="props.onItemClick?.()"
            >
                <UserPlus
                    class="h-6 w-6 shrink-0 text-primary-500 md:h-5 md:w-5"
                />
                <span v-if="!isCompact">Sign up</span>
            </RouterLink>
            <button
                v-if="auth.user && !auth.user.is_guest"
                type="button"
                class="nav-item flex items-center gap-x-3 rounded-md p-3 text-left text-base font-semibold md:p-2 md:text-sm"
                @click="handleLogout"
            >
                <LogOut
                    class="h-6 w-6 shrink-0 text-primary-500 md:h-5 md:w-5"
                />
                <span v-if="!isCompact">Sign out</span>
            </button>
        </div>
        <div class="flex">
            <button
                type="button"
                class="btn-outline hidden md:block"
                @click="handleSidebarToggle"
            >
                <span class="sr-only">
                    {{ isCompact ? 'Expand sidebar' : 'Compact sidebar' }}
                </span>
                <PanelLeftOpen v-if="isCompact" class="h-5 w-5" />
                <PanelLeftClose v-else class="h-5 w-5" />
            </button>

            <AppearanceToggleTab v-if="!isCompact" :show-text="false" />
        </div>
    </div>
</template>
