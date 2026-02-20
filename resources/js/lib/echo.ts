import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { authenticateBroadcasting } from '@/lib/api/client';

type ReverbEcho = InstanceType<typeof Echo<'reverb'>>;

declare global {
    interface Window {
        Pusher: typeof Pusher;
        Echo: ReverbEcho;
    }
}

window.Pusher = Pusher;

let echoInstance: ReverbEcho | null = null;

export const initEcho = (): ReverbEcho => {
    if (echoInstance) {
        return echoInstance;
    }

    const rawHost = String(
        import.meta.env['VITE_REVERB_HOST'] ?? window.location.hostname,
    );
    const wsHost = rawHost === 'localhost' ? window.location.hostname : rawHost;

    const configuredPort = Number.parseInt(
        String(import.meta.env['VITE_REVERB_PORT'] ?? ''),
        10,
    );
    const port = Number.isFinite(configuredPort) ? configuredPort : undefined;

    echoInstance = new Echo({
        broadcaster: 'reverb',
        key: import.meta.env['VITE_REVERB_APP_KEY'],
        wsHost,
        wsPort: port ?? 80,
        wssPort: port ?? 443,
        forceTLS:
            (import.meta.env['VITE_REVERB_SCHEME'] ?? 'https') === 'https',
        enabledTransports: ['ws', 'wss'],
        authorizer: (channel) => {
            return {
                authorize: (
                    socketId: string,
                    callback: (error: Error | null, data: any) => void,
                ) => {
                    void authenticateBroadcasting({
                        socket_id: socketId,
                        channel_name: channel.name,
                    })
                        .then((result) => {
                            if (result._tag === 'Success') {
                                callback(null, result.data);
                            } else {
                                callback(
                                    new Error(
                                        result._tag === 'ValidationError'
                                            ? 'Validation failed'
                                            : 'Authentication failed',
                                    ),
                                    result,
                                );
                            }
                        })
                        .catch((error) => {
                            callback(error as Error, null);
                        });
                },
            };
        },
    });

    window.Echo = echoInstance;

    return echoInstance;
};

export const echo = new Proxy({} as ReverbEcho, {
    get(target, prop) {
        const instance = initEcho();
        return (instance as any)[prop];
    },
});
