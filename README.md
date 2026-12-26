# Laravel Vue SPA

A modern, high-performance **Laravel 12 + Vue 3** Single Page Application featuring an **Effect-based API layer**, **type-safe schemas**, **real-time WebSockets**, **PWA support**, and **Google OAuth integration**.

---

## 🚀 Tech Stack

### Backend (Laravel 12)
- **PHP 8.5+** with strict typing.
- **Laravel 12** API-first architecture.
- **Sanctum 4** (session/cookie auth + CSRF).
- **Socialite 5** for Google OAuth.
- **Reverb 1.7** for real-time broadcasting.
- **Spatie Laravel Data** for DTOs + validation.
- **Filament 4** admin panel.
- **Pest 4** testing.

### Frontend (Vue 3)
- **Vue 3** + Composition API + SFCs.
- **Vue Router 4** for client routing.
- **Pinia** for app state.
- **Effect** for typed async/error handling in API logic.
- **Laravel Echo + Pusher JS** for realtime channels.
- **Tailwind CSS v4** for styling.
- **Dexie/IDB** for offline API caching.
- **Vite 7 + vite-plugin-pwa**.

---

## 🏗️ Architecture

### Backend
- Business logic in **Action classes** (`app/Actions/`).
- Data contracts in `app/Data/Models`, `app/Data/Requests`, `app/Data/Response`.
- Type contracts are transformed to frontend schemas via `npm run types:generate` (or `php artisan effect-schema:transform`) using `effect-schema.toml`.

### Frontend
- App bootstrap + router: `resources/js/app/`.
- Feature pages: `resources/js/features/`.
- Reusable UI/components: `resources/js/components/`.
- State stores: `resources/js/stores/`.
- Vue composables: `resources/js/composables/`.
- API layer: `resources/js/lib/api/`.
- Generated schemas: `resources/js/schemas/`.

---

## 🔐 Authentication

The app supports:
1. **Email/Password** via Laravel session auth.
2. **Google OAuth** via Socialite callback flow.

Highlights:
- Auth session/user persistence handled by `AuthManager` + Pinia `auth` store.
- API requests use CSRF-cookie flow (`/sanctum/csrf-cookie`) and `credentials: include`.
- Route access control is enforced in `resources/js/app/router/guards.ts`.

---

## ⚡ Real-Time (Reverb)

- Backend events implementing `ShouldBroadcast` are pushed through Reverb.
- Frontend uses `resources/js/lib/echo.ts` and `resources/js/lib/echoManager.ts`.
- Notifications/presence subscriptions are consumed through composables.

### Run Reverb
```bash
php artisan reverb:start
```

Or run the full dev stack:
```bash
composer run dev
./tmux-dev.sh
```

---

## 🛠️ Feature Workflow

1. Create migration/model.
2. Add Data DTOs/Requests/Responses.
3. Implement Action class.
4. Register API route.
5. Run `npm run types:generate` (or `php artisan effect-schema:transform`).
6. Add/extend API methods in `resources/js/lib/api/client.ts`.
7. Implement/adjust Vue feature page and route.
8. Add/update tests.

---

## 📦 Getting Started

### Prerequisites
- PHP 8.5+
- Node.js 20+
- Composer + npm

### Install
```bash
composer run setup
composer run dev
```

### Useful Commands
- `npm run types:generate` – sync PHP data contracts to TS schemas (also available via `php artisan effect-schema:transform`).
- `php artisan reverb:start` – start realtime server.
- `php artisan test` – run backend/browser tests.
- `npm run format` – format frontend resources.
- `npm run lint` – run ESLint (auto-fix).
- `npm run types` – run `vue-tsc`.
- `npm run build` – production build.

---

## 📱 PWA & Offline

- Service worker via `vite-plugin-pwa`.
- API response caching in `resources/js/lib/api/cache.ts`.
- Offline status surfaced in UI (banner + guarded actions).

---

## 📊 Project Structure
```text
├── app/
│   ├── Actions/
│   ├── Data/
│   ├── Events/
│   └── Models/
├── resources/js/
│   ├── app/
│   ├── components/
│   ├── composables/
│   ├── features/
│   ├── lib/
│   ├── schemas/
│   ├── stores/
│   └── types/
├── routes/
│   ├── api.php
│   ├── channels.php
│   └── web.php
├── tests/
│   ├── Feature/
│   └── Browser/
└── vite.config.js
```

---

## 📄 License
MIT
