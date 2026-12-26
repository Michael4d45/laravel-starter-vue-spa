import { defineStore } from 'pinia';
import {
    disconnectGoogle as apiDisconnectGoogle,
    login as apiLogin,
    logout as apiLogout,
    register as apiRegister,
    showUser,
} from '@/lib/api/client';
import type { UserData } from '@/schemas/App/Data/Models/UserData';
import type { LoginRequest } from '@/schemas/App/Data/Requests/LoginRequest';
import type { RegisterRequest } from '@/schemas/App/Data/Requests/RegisterRequest';

const USER_KEY = 'auth_user';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as UserData | null,
        hasFetchedUser: false,
        isLoading: false,
        isFetchingUser: false,
    }),
    getters: {
        isAuthenticated: (state) => !!state.user,
        isGuest: (state) => !state.user || state.user.is_guest,
    },
    actions: {
        getStoredUser(): UserData | null {
            const userJson = localStorage.getItem(USER_KEY);
            if (!userJson) {
                return null;
            }

            try {
                return JSON.parse(userJson) as UserData;
            } catch {
                localStorage.removeItem(USER_KEY);
                return null;
            }
        },

        persistUser(user: UserData | null): void {
            if (user) {
                localStorage.setItem(USER_KEY, JSON.stringify(user));
            } else {
                localStorage.removeItem(USER_KEY);
            }
        },

        setUser(user: UserData | null): void {
            this.user = user;
            this.persistUser(user);
            this.hasFetchedUser = true;
        },

        clear(): void {
            this.user = null;
            this.hasFetchedUser = true;
            this.persistUser(null);
        },

        init(): void {
            this.user = this.getStoredUser();
            // TODO: see if we can fetch user from api.
            this.hasFetchedUser = true;
        },

        async fetchUser() {
            if (this.isFetchingUser) {
                return;
            }
            this.isFetchingUser = true;
            const result = await showUser();
            if (result._tag === 'Success') {
                this.setUser(result.data);
            } else {
                this.clear();
            }
            this.isFetchingUser = false;
            return result;
        },

        async login(payload: LoginRequest) {
            this.isLoading = true;
            const result = await apiLogin(payload);
            if (result._tag === 'Success') {
                await this.fetchUser();
            }
            this.isLoading = false;
            return result;
        },

        async register(payload: RegisterRequest) {
            this.isLoading = true;
            const result = await apiRegister(payload);
            if (result._tag === 'Success') {
                await this.fetchUser();
            }
            this.isLoading = false;
            return result;
        },

        async logout() {
            this.isLoading = true;
            const result = await apiLogout();
            if (result._tag === 'Success') {
                this.clear();
            }
            this.isLoading = false;
            return result;
        },

        googleLogin(reconnect = false, remember = false): void {
            const params = new URLSearchParams();
            if (reconnect) {
                params.set('reconnect', '1');
            }
            if (remember) {
                params.set('remember', '1');
            }

            const query = params.toString();
            window.location.href = `/auth/google${query ? `?${query}` : ''}`;
        },

        async disconnectGoogle() {
            const result = await apiDisconnectGoogle();
            if (result._tag === 'Success') {
                this.setUser(result.data.user);
            }
            return result;
        },
    },
});
