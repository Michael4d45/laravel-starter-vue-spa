import { createRouter, createWebHistory } from 'vue-router';
import { registerRouteGuards } from './guards';

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('@/features/home/HomePage.vue'),
    },
    {
        path: '/content',
        name: 'content',
        component: () => import('@/features/content/ContentPage.vue'),
    },
    {
        path: '/profile',
        name: 'profile',
        component: () => import('@/features/profile/ProfilePage.vue'),
        meta: { requiresAuth: true },
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/features/auth/LoginPage.vue'),
        meta: { isAuthPage: true },
    },
    {
        path: '/register',
        name: 'register',
        component: () => import('@/features/auth/RegisterPage.vue'),
        meta: { isAuthPage: true },
    },
    {
        path: '/forgot-password',
        name: 'forgot-password',
        component: () => import('@/features/auth/ForgotPasswordPage.vue'),
        meta: { isAuthPage: true },
    },
    {
        path: '/reset-password/:email/:token',
        name: 'reset-password',
        component: () => import('@/features/auth/ResetPasswordPage.vue'),
        meta: { isAuthPage: true },
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/features/error/NotFoundPage.vue'),
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

registerRouteGuards(router);

export default router;
