# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server (`.claude/launch.json` config `dev` pins port 5173)
- `npm run build` — `tsc -b` type-check then `vite build`
- `npm run lint` — ESLint (typescript-eslint, react-hooks, react-refresh)
- `npm run preview` — serve production build

No test framework is configured. Type-check alone: `npx tsc -b`.

Env: copy `.env.example` → `.env`. `VITE_API_URL` (backend base, e.g. `http://localhost:8000/api`), `VITE_APP_NAME`. Read via `src/config/env.ts`, not `import.meta.env` directly. Backend lives in sibling repo `../whats_next_task_manager_backend`.

## Stack

React 19 + React Compiler (babel preset in `vite.config.ts` — avoid manual `useMemo`/`useCallback`), Vite 8, TypeScript (strict, `verbatimModuleSyntax` → use `import type`), Tailwind v4 (class-based dark mode via `.dark` on `<html>`), Redux Toolkit (client state), TanStack Query (server state/mutations), react-hook-form, zod v4, axios, sonner, lucide-react. Path alias `@/` → `src/`. Deployed on Vercel (`vercel.json` SPA rewrite). UI text is Spanish.

## Architecture

Feature-sliced, clean-architecture layering under `src/features/<feature>/`:

- `domain/` — zod `schemas/`, `types/` (inferred from schemas via `z.infer`), abstract `datasources/` and `repositories/` classes
- `infrastructure/` — `*DatasourceImpl` (calls axios `api`, validates with `parseResponse(Schema, data)`, wraps failures in `toDomainError`) and `*RepositoryImpl` (delegates to datasource)
- `presentation/` — `screens/`, `hooks/`, `providers/`. The provider file wires `new DatasourceImpl(api)` → `new RepositoryImpl(ds)` → provider singleton (see `auth/presentation/providers/authRepositoryProvider.ts`). Hooks call the singleton; screens use hooks + `useMutation`/`useQuery`.
- `slices/` — Redux slices; register new reducers in `src/config/store/store.ts`

Every folder has a barrel file named after itself (`domain/domain.ts`, `auth/auth.ts`, `shared/shared.ts`). Cross-feature imports go through the feature barrel (`@/features/shared/shared`); intra-feature imports use relative paths.

`features/shared/` holds reusable components (form fields take `register` + `validation` + `errorMessage` props from react-hook-form), layouts (`AppLayout` with sidebar, `AuthLayout`), theme and notification contexts, and the `DomainError` hierarchy. Notifications go through `useNotification()` (a `NotificationAdapter` interface, Sonner implementation) — don't call `toast` directly.

### Errors

Datasources must throw `DomainError` subclasses (`shared/domain/errors/errors.ts`). `toDomainError` maps axios status → subclass and pulls `message`/`error` from the response body. `queryClient` skips retries for `DomainError` with status < 500. Screens show `error.message` via notifications.

### Auth flow

- Token + user persisted in localStorage via `config/http/tokenStorage.ts`; `authSlice` initial state hydrates from it (user re-validated with zod).
- axios request interceptor adds `Bearer` token. Response interceptor on 401 (except endpoints in `authConfig.endpoints`) clears storage and calls the handler registered in `main.tsx` (clears query cache + dispatches `logout`).
- Routing (`src/router/`): paths in `paths.ts`, sidebar items in `navigation.ts`, `GuestRoute`/`ProtectedRoute` guards; login redirects back to `location.state.from`.

### Adding a page

Add path to `router/paths.ts`, route inside the `ProtectedRoute`/`AppLayout` block in `AppRouter.tsx`, and a `NavItem` in `router/navigation.ts` if it belongs in the sidebar.

### Styling

Design tokens in `src/index.css` `@theme`: `plum-*` (brand/primary), `now-*` (amber "today" marker: next items, keyboard focus outline), `mist-*` (violet-tinted neutrals — use instead of `gray-*`). Fonts: Archivo expanded via `font-wide` (titles/display), Instrument Sans (body), JetBrains Mono (`font-mono`, codes/dates), loaded from Google Fonts in `index.html`. Shared classes: `.form`, `.form_footer`, `.card`, `.title`, `.field_label`, `.field_error`, `.text_form_field`, `.text_form_field_error`, `.link`, `.link_muted`. Always include `dark:` variants.

Auth: `GuestRoute` (login/register/forgot/reset), `PendingConfirmationRoute` (`/confirm-account`, signed in but `isConfirmed=false`), `ProtectedRoute` (confirmed only; runs `GET /auth/check-status` once per load via `SESSION_QUERY_KEY` to renew the JWT).
