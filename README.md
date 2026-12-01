# vite_react_app_wrapper

Base Vite + React con autenticación, rutas y estado global listos para conectar a un backend con token Bearer.

**Stack:** React 19 (React Compiler) · Vite 8 · TypeScript · Tailwind v4 · React Router 7 · Redux Toolkit · TanStack Query · axios · zod · react-hook-form · sonner · lucide-react.

## Inicio

```bash
cp .env.example .env
npm install
npm run dev
```

Verificación: `npm run build` y `npm run lint`.

## Conectar al backend

- `.env` → `VITE_API_URL`, `VITE_APP_NAME`.
- `src/config/auth.config.ts` → endpoints `login` / `register` y llaves de localStorage.
- `src/features/auth/domain/schemas/schemas.ts` → `AuthUserSchema` (`{ id: string }`) y `AuthSessionSchema` (`{ token, user }`), que es la respuesta esperada de `login` y `register`.
- `src/features/auth/domain/types/types.ts` → `LoginForm` y `RegisterForm`.

## Estructura

```
src/
  main.tsx                 handler global de 401 + <AppProviders><AppRouter/>
  app/AppProviders.tsx     Theme → Notificaciones → React Query → Redux
  config/
    env.ts
    auth.config.ts
    http/axios.ts          cliente `api` con Bearer y logout en 401
    http/tokenStorage.ts   token + usuario en localStorage
    query/queryClient.ts
    store/store.ts         Redux: auth, ui
    store/hooks.ts         useAppDispatch / useAppSelector
  router/
    AppRouter.tsx
    paths.ts
    navigation.ts          links del sidebar
    guards/                ProtectedRoute · GuestRoute
  features/
    auth/                  domain · infrastructure · presentation · slices
    shared/                componentes, layouts, errores, tema, notificaciones, uiSlice
    dashboard/             pantalla de ejemplo
```

## Auth

- `useAuth()` → `{ user, isAuthenticated, signIn, signUp, signOut }`.
- `signIn` / `signUp` guardan la sesión en localStorage; al recargar, el slice `auth` se hidrata desde ahí.
- `signOut` limpia localStorage, la caché de React Query y el estado.
- Un 401 en cualquier endpoint que no sea login/register cierra la sesión.
- Capas: `AuthDatasource` → `AuthDatasourceImpl` → `AuthRepositoryImpl` → `AuthProvider` → `authRepositoryProvider`.

## Rutas

- `GuestRoute` + `AuthLayout`: `/login`, `/register`.
- `ProtectedRoute` + `AppLayout`: `/dashboard`.
- Sin sesión, una ruta privada redirige a login y vuelve a ella después de autenticarse.

## Agregar una feature

```
features/<feature>/
  <feature>.ts
  domain/          schemas · types · datasources · repositories
  infrastructure/  datasources/*Impl (api + parseResponse + toDomainError) · repositories/*Impl
  presentation/    providers · screens · components
```

Ruta en `router/paths.ts` + `AppRouter.tsx`, link en `router/navigation.ts`.
