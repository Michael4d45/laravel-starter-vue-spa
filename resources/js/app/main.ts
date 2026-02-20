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

const authStore = useAuthStore(pinia);
authStore.init();
void authStore.fetchUser();

const urlParams = new URLSearchParams(window.location.search);
const authStatus = urlParams.get('auth');
if (authStatus === 'success') {
    toast.success({ message: 'Logged in successfully' });
} else if (authStatus === 'error') {
    toast.error({
        message:
            urlParams.get('message') ||
            'An error occurred during authentication',
    });
}

if (authStatus === 'success' || authStatus === 'error') {
    const url = new URL(window.location.href);
    url.searchParams.delete('auth');
    url.searchParams.delete('message');
    window.history.replaceState({}, document.title, url.toString());
}

const savedAppearance = (localStorage.getItem('appearance') ?? 'system') as
    | 'light'
    | 'dark'
    | 'system';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const shouldApplyDark =
    savedAppearance === 'dark' || (savedAppearance === 'system' && prefersDark);
document.documentElement.classList.toggle('dark', shouldApplyDark);
document.documentElement.style.colorScheme = shouldApplyDark ? 'dark' : 'light';

app.mount('#app');
