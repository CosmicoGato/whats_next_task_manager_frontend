import { authConfig } from '@/config/auth.config';
import { AuthUserSchema } from '@/features/auth/domain/schemas/schemas';
import type { AuthSession, AuthUser } from '@/features/auth/domain/types/types';

export const tokenStorage = {
    getToken: (): string | null => localStorage.getItem(authConfig.storage.tokenKey),

    getUser(): AuthUser | null {
        try {
            const raw = localStorage.getItem(authConfig.storage.userKey);
            const result = AuthUserSchema.safeParse(raw ? JSON.parse(raw) : null);
            return result.success ? result.data : null;
        } catch {
            return null;
        }
    },

    save({ token, user }: AuthSession): void {
        localStorage.setItem(authConfig.storage.tokenKey, token);
        localStorage.setItem(authConfig.storage.userKey, JSON.stringify(user));
    },

    clear(): void {
        localStorage.removeItem(authConfig.storage.tokenKey);
        localStorage.removeItem(authConfig.storage.userKey);
    },
};
