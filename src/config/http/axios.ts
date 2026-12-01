import axios, { type AxiosError } from 'axios';
import { env } from '@/config/env';
import { authConfig } from '@/config/auth.config';
import { tokenStorage } from './tokenStorage';

export const api = axios.create({
    baseURL: env.apiUrl,
    headers: { Accept: 'application/json' },
});

let unauthorizedHandler: (() => void) | null = null;
export const setUnauthorizedHandler = (handler: () => void) => {
    unauthorizedHandler = handler;
};

api.interceptors.request.use((config) => {
    const token = tokenStorage.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const PUBLIC_ENDPOINTS: string[] = Object.values(authConfig.endpoints);

api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const url = error.config?.url ?? '';
        if (error.response?.status === 401 && !PUBLIC_ENDPOINTS.includes(url)) {
            tokenStorage.clear();
            unauthorizedHandler?.();
        }
        return Promise.reject(error);
    },
);
