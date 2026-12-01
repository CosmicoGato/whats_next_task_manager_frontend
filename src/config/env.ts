export const env = {
    appName: import.meta.env.VITE_APP_NAME ?? 'App',
    apiUrl: import.meta.env.VITE_API_URL ?? '',
} as const;
