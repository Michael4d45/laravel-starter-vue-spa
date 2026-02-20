import { Effect, Schema } from 'effect';
import { apiCache } from '@/lib/api/cache';
import { db } from '@/lib/db';
import { getCookieValue } from '@/lib/utils';

const USER_KEY = 'auth_user';

const clearStoredAuthData = (): void => {
    localStorage.removeItem(USER_KEY);
};

const ErrorsSchema = Schema.Record({
    key: Schema.String,
    value: Schema.Array(Schema.String),
});

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>;

export type ApiError =
    | { _tag: 'ValidationError'; message: string; errors: Errors }
    | { _tag: 'CsrfTokenExpiredError'; message: string }
    | { _tag: 'AuthenticationError'; message: string }
    | { _tag: 'NotFoundError'; message: string }
    | { _tag: 'TooManyAttemptsError'; message: string }
    | { _tag: 'ParseError'; message: string }
    | { _tag: 'FatalError'; message: string }
    | { _tag: 'FetchError'; message: string };

export type EffectResult<A> =
    | { _tag: 'Success'; data: A }
    | { _tag: 'ValidationError'; message: string; errors: Errors }
    | { _tag: 'CsrfTokenExpiredError'; message: string }
    | { _tag: 'AuthenticationError'; message: string }
    | { _tag: 'NotFoundError'; message: string }
    | { _tag: 'TooManyAttemptsError'; message: string }
    | { _tag: 'ParseError'; message: string }
    | { _tag: 'FatalError'; message: string }
    | { _tag: 'FetchError'; message: string };

const CSRF_TTL_MS = 2 * 60 * 60 * 1000;

let tokenExpiresAt: number | null = null;
let csrfToken = decodeURIComponent(getCookieValue('XSRF-TOKEN') ?? '');

export const ensureCsrfToken = Effect.gen(function* () {
    const response = yield* Effect.tryPromise({
        try: () =>
            fetch('/sanctum/csrf-cookie', {
                credentials: 'include',
                headers: { Accept: 'application/json' },
            }),
        catch: (error) => ({
            _tag: 'FatalError' as const,
            message: `CSRF fetch failed: ${error}`,
        }),
    });

    if (!response.ok) {
        return yield* Effect.fail({
            _tag: 'FatalError' as const,
            message: 'Failed to obtain CSRF token',
        });
    }

    csrfToken = decodeURIComponent(getCookieValue('XSRF-TOKEN') ?? '');
    tokenExpiresAt = Date.now() + CSRF_TTL_MS;

    if (!csrfToken) {
        return yield* Effect.fail({
            _tag: 'FatalError' as const,
            message: 'CSRF token missing after fetch',
        });
    }
});

export const clearCsrfToken = () => {
    csrfToken = '';
    tokenExpiresAt = null;
};

export const csrfTokenCheck = Effect.gen(function* () {
    const tokenInCookie = decodeURIComponent(
        getCookieValue('XSRF-TOKEN') ?? '',
    );

    if (
        !csrfToken ||
        !tokenInCookie ||
        !tokenExpiresAt ||
        tokenExpiresAt < Date.now()
    ) {
        yield* ensureCsrfToken;
    }

    return csrfToken;
});

export const httpRequest = (url: string, options?: RequestInit) =>
    Effect.gen(function* () {
        const requestOptions = options ?? { method: 'GET' };

        const headers = new Headers(requestOptions.headers);

        if (!headers.has('Accept')) {
            headers.set('Accept', 'application/json');
        }

        const token = yield* csrfTokenCheck;
        if (token) {
            headers.set('X-XSRF-TOKEN', token);
        }

        const response = yield* Effect.tryPromise({
            try: () =>
                fetch(url, {
                    ...requestOptions,
                    credentials: 'include',
                    headers,
                }),
            catch: (error) => ({
                _tag: 'FetchError' as const,
                message: `Network error: ${error}`,
            }),
        });

        if (!response.ok) {
            const contentType = response.headers.get('content-type');
            let errorData: unknown = null;

            if (contentType?.includes('application/json')) {
                errorData = yield* Effect.tryPromise({
                    try: () => response.json(),
                    catch: (error) => ({
                        _tag: 'ParseError' as const,
                        message: `Failed to parse error response: ${error}`,
                    }),
                });
            }

            if (response.status === 422) {
                const decoded = yield* Schema.decodeUnknown(ErrorsSchema)(
                    (errorData as any)?.errors || [],
                );
                return yield* Effect.fail({
                    _tag: 'ValidationError' as const,
                    errors: decoded,
                    message: (errorData as any)?.message || 'ValidationError',
                });
            }
            if (response.status === 419) {
                return yield* Effect.fail({
                    _tag: 'CsrfTokenExpiredError' as const,
                    message: 'CSRF token expired',
                });
            }
            if (response.status === 401) {
                return yield* Effect.fail({
                    _tag: 'AuthenticationError' as const,
                    message: (errorData as any)?.message || 'Unauthenticated',
                });
            }
            if (response.status === 404) {
                return yield* Effect.fail({
                    _tag: 'NotFoundError' as const,
                    message: (errorData as any)?.message || 'Not found',
                });
            }
            if (response.status === 429) {
                return yield* Effect.fail({
                    _tag: 'TooManyAttemptsError' as const,
                    message: 'Too many attempts',
                });
            }

            return yield* Effect.fail({
                _tag: 'FatalError' as const,
                message: `HTTP ${response.status}: ${response.statusText}`,
            });
        }

        return response;
    });

export const sendWithPayload = (url: string, options?: RequestInit) =>
    Effect.flatMap((decodedPayload) =>
        httpRequest(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(decodedPayload),
            ...(options || {}),
        }),
    );

interface RetryContext {
    retried419?: boolean;
    retriedFetchError?: boolean;
}

export const withRetry =
    (context: string, retryCtx: RetryContext = {}) =>
    <A>(effect: Effect.Effect<A, ApiError>): Effect.Effect<A, ApiError> => {
        return effect.pipe(
            Effect.catchTag('CsrfTokenExpiredError', (error) => {
                if (!retryCtx.retried419) {
                    console.log(`${context}: CSRF expired, retrying...`);
                    return ensureCsrfToken.pipe(
                        Effect.flatMap(() =>
                            withRetry(context + ' (csrf retry)', {
                                ...retryCtx,
                                retried419: true,
                            })(effect),
                        ),
                    );
                }
                clearStoredAuthData();
                return Effect.fail(error);
            }),
            Effect.catchTag('FetchError', (error) => {
                if (!retryCtx.retriedFetchError) {
                    console.log(`${context}: Fetch failed, retrying...`);
                    return withRetry(context + ' (fetch retry)', {
                        ...retryCtx,
                        retriedFetchError: true,
                    })(effect);
                }
                return Effect.fail(error);
            }),
        );
    };

export const decodeJson =
    <A, I>(schema: Schema.Schema<A, I>) =>
    (effect: Effect.Effect<Response, ApiError>) =>
        effect.pipe(
            Effect.flatMap((response: Response) =>
                Effect.tryPromise({
                    try: () => response.json(),
                    catch: (error) => ({
                        _tag: 'ParseError' as const,
                        message: `JSON parse error: ${error}`,
                    }),
                }),
            ),
            Effect.flatMap((data) => Schema.decodeUnknown(schema)(data)),
        );

export const withCache = <A>(cacheKey: string) => {
    return (effect: Effect.Effect<A, ApiError>) =>
        Effect.gen(function* () {
            if (!navigator.onLine) {
                const cached = yield* Effect.promise(() =>
                    apiCache.get<A>(cacheKey),
                );
                if (cached !== undefined) {
                    return cached;
                }
                return yield* Effect.fail({
                    _tag: 'FatalError' as const,
                    message: 'You are offline and no cached data is available.',
                });
            }

            const data = yield* effect;
            yield* Effect.promise(() => apiCache.set(cacheKey, data));
            return data;
        });
};

export const runEffect = <A>(
    effect: Effect.Effect<A, ApiError>,
): Promise<EffectResult<A>> => {
    return Effect.runPromise(
        effect.pipe(
            Effect.map((data) => ({ _tag: 'Success' as const, data })),
            Effect.tapError((error) =>
                Effect.sync(() => {
                    if (error._tag === 'AuthenticationError') {
                        clearStoredAuthData();
                    }
                }),
            ),
            Effect.catchAll((error) => Effect.succeed(error)),
        ),
    );
};

export const resetApiCache = async (): Promise<void> => {
    await apiCache.clear();
    await db.apiCache.clear();
};
