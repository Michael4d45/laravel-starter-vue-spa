import { Effect, pipe, Schema } from 'effect';
import { apiCache } from '@/lib/api/cache';
import {
    clearCsrfToken,
    decodeJson,
    ensureCsrfToken,
    httpRequest,
    runEffect,
    sendWithPayload,
    withRetry,
} from '@/lib/api/core';
import { UserDataSchema } from '@/schemas/App/Data/Models/UserData';
import type { AuthenticateBroadcastingRequest } from '@/schemas/App/Data/Requests/AuthenticateBroadcastingRequest';
import { AuthenticateBroadcastingRequestSchema } from '@/schemas/App/Data/Requests/AuthenticateBroadcastingRequest';
import type { LoginRequest } from '@/schemas/App/Data/Requests/LoginRequest';
import { LoginRequestSchema } from '@/schemas/App/Data/Requests/LoginRequest';
import type { RegisterRequest } from '@/schemas/App/Data/Requests/RegisterRequest';
import { RegisterRequestSchema } from '@/schemas/App/Data/Requests/RegisterRequest';
import type { ResetPasswordRequest } from '@/schemas/App/Data/Requests/ResetPasswordRequest';
import { ResetPasswordRequestSchema } from '@/schemas/App/Data/Requests/ResetPasswordRequest';
import { AuthenticateBroadcastingResponseSchema } from '@/schemas/App/Data/Response/AuthenticateBroadcastingResponse';
import { ContentItemsSchema } from '@/schemas/App/Data/Response/ContentItems';
import { DisconnectGoogleResponseSchema } from '@/schemas/App/Data/Response/DisconnectGoogleResponse';
import { MessageResponseSchema } from '@/schemas/App/Data/Response/MessageResponse';

export async function login(payload: LoginRequest) {
    return runEffect(
        pipe(
            payload,
            Schema.encodeUnknown(LoginRequestSchema),
            sendWithPayload('/login'),
            withRetry('login'),
            decodeJson(MessageResponseSchema),
            Effect.tap(ensureCsrfToken),
        ),
    );
}

export async function register(payload: RegisterRequest) {
    return runEffect(
        pipe(
            payload,
            Schema.encodeUnknown(RegisterRequestSchema),
            sendWithPayload('/register'),
            withRetry('register'),
            decodeJson(MessageResponseSchema),
            Effect.tap(ensureCsrfToken),
        ),
    );
}

export async function logout() {
    return runEffect(
        pipe(
            httpRequest('/logout', { method: 'POST' }),
            decodeJson(MessageResponseSchema),
            Effect.tap(() =>
                Effect.sync(() => {
                    void apiCache.clear();
                    clearCsrfToken();
                }),
            ),
        ),
    );
}

export async function sendPasswordResetLink(email: string) {
    return runEffect(
        pipe(
            httpRequest('/api/send-password-reset-link', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            }),
            withRetry('sendPasswordResetLink'),
            decodeJson(MessageResponseSchema),
        ),
    );
}

export async function resetPassword(payload: ResetPasswordRequest) {
    return runEffect(
        pipe(
            payload,
            Schema.encodeUnknown(ResetPasswordRequestSchema),
            sendWithPayload('/api/reset-password'),
            withRetry('resetPassword'),
            decodeJson(MessageResponseSchema),
        ),
    );
}

export async function resendVerificationEmail() {
    return runEffect(
        pipe(
            httpRequest('/api/send-email-verification-notification', {
                method: 'POST',
            }),
            withRetry('resendVerificationEmail'),
            decodeJson(MessageResponseSchema),
        ),
    );
}

export async function disconnectGoogle() {
    return runEffect(
        pipe(
            httpRequest('/api/disconnect-google', { method: 'POST' }),
            withRetry('disconnectGoogle'),
            decodeJson(DisconnectGoogleResponseSchema),
        ),
    );
}

export async function showUser() {
    return runEffect(
        pipe(
            httpRequest('/api/user'),
            withRetry('showUser'),
            decodeJson(UserDataSchema),
        ),
    );
}

export async function showContent() {
    return runEffect(
        pipe(
            httpRequest('/api/content'),
            withRetry('showContent'),
            decodeJson(ContentItemsSchema),
        ),
    );
}

export async function authenticateBroadcasting(
    payload: AuthenticateBroadcastingRequest,
) {
    return runEffect(
        pipe(
            payload,
            Schema.encodeUnknown(AuthenticateBroadcastingRequestSchema),
            sendWithPayload('/api/broadcasting/auth'),
            withRetry('authenticateBroadcasting'),
            decodeJson(AuthenticateBroadcastingResponseSchema),
        ),
    );
}
