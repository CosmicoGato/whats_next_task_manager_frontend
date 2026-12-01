import { tokenStorage } from '@/config/http/tokenStorage';
import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { AuthSession, AuthUser, LoginForm, RegisterPayload, ResetPasswordPayload } from '../../domain/types/types';

export class AuthProvider {
    constructor(private readonly repository: AuthRepository) {}

    private persist(session: AuthSession): AuthUser {
        tokenStorage.save(session);
        return session.user;
    }

    async login(payload: LoginForm): Promise<AuthUser> {
        return this.persist(await this.repository.login(payload));
    }

    async register(payload: RegisterPayload): Promise<AuthUser> {
        return this.persist(await this.repository.register(payload));
    }

    /** Validates the current token and stores the renewed one. Only works for confirmed users. */
    async checkStatus(): Promise<AuthUser> {
        return this.persist(await this.repository.checkStatus());
    }

    /** Confirms the account and refreshes the session so the stored user is marked as confirmed. */
    async confirmAccount(token: string): Promise<{ user: AuthUser; message: string }> {
        const message = await this.repository.confirmAccount(token);
        const user = await this.checkStatus();
        return { user, message };
    }

    resendConfirmationToken(): Promise<void> {
        return this.repository.resendConfirmationToken();
    }

    requestPasswordReset(email: string): Promise<void> {
        return this.repository.requestPasswordReset(email);
    }

    resetPassword(payload: ResetPasswordPayload): Promise<string> {
        return this.repository.resetPassword(payload);
    }

    logout(): void {
        tokenStorage.clear();
    }
}
