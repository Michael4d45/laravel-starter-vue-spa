import { createPinia } from 'pinia';
import { createApp } from 'vue';

import { toast } from '@/lib/toast';
import { useAuthStore } from '@/stores/auth';
import App from './App.vue';
import router from './router';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// --- Authentication initialization ---
// Grab the auth store, initialize any listeners/state, and attempt to fetch
// the currently authenticated user (if a session or token exists).
const authStore = useAuthStore(pinia);
authStore.init();
void authStore.fetchUser();

// --- OAuth / auth redirect handling ---
// Read `?auth=success` or `?auth=error` and show a toast message accordingly.
const urlParams = new URLSearchParams(window.location.search);
const authStatus = urlParams.get('auth');
if (authStatus === 'success') {
    // Inform the user that login succeeded
    toast.success({ message: 'Logged in successfully' });
} else if (authStatus === 'error') {
    // Show an error message; prefer a server-supplied message when available
    toast.error({
        message:
            urlParams.get('message') ||
            'An error occurred during authentication',
    });
}

// Remove auth-related query params from the URL so the toast doesn't reappear
if (authStatus === 'success' || authStatus === 'error') {
    const url = new URL(window.location.href);
    url.searchParams.delete('auth');
    url.searchParams.delete('message');
    window.history.replaceState({}, document.title, url.toString());
}

// --- Appearance / theme handling ---
// Determine whether to apply dark mode based on:
// 1) an explicit saved preference in localStorage (`appearance`), or
// 2) the user's OS-level `prefers-color-scheme` when `system` is selected.
// We toggle the `dark` class for Tailwind/dark-mode and set `color-scheme`
// so browser UI/form controls match the chosen theme.
const savedAppearance = (localStorage.getItem('appearance') ?? 'system') as
    | 'light'
    | 'dark'
    | 'system';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const shouldApplyDark =
    savedAppearance === 'dark' || (savedAppearance === 'system' && prefersDark);
document.documentElement.classList.toggle('dark', shouldApplyDark);
document.documentElement.style.colorScheme = shouldApplyDark ? 'dark' : 'light';

// Mount the Vue app into the DOM
app.mount('#app');
