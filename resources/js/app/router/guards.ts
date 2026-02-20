import type { Router } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

export function registerRouteGuards(router: Router): void {
    router.beforeEach(async (to) => {
        const auth = useAuthStore();

        if (
            (to.meta?.requiresAuth || to.meta?.isAuthPage) &&
            !auth.hasFetchedUser
        ) {
            await auth.fetchUser();
        }

        if (to.meta?.requiresAuth && !auth.isAuthenticated) {
            return '/login';
        }

        if (to.meta?.isAuthPage && auth.isAuthenticated) {
            return '/';
        }

        return true;
    });
}
