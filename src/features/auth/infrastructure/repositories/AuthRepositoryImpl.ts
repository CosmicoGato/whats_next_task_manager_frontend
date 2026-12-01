import type { AuthDatasource } from '../../domain/datasources/AuthDatasource';
import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { AuthSession, LoginForm, RegisterPayload, ResetPasswordPayload } from '../../domain/types/types';

export class AuthRepositoryImpl implements AuthRepository {
    constructor(private readonly datasource: AuthDatasource) {}

    login(payload: LoginForm): Promise<AuthSession> {
        return this.datasource.login(payload);
    }

    register(payload: RegisterPayload): Promise<AuthSession> {
        return this.datasource.register(payload);
    }

    checkStatus(): Promise<AuthSession> {
        return this.datasource.checkStatus();
    }

    confirmAccount(token: string): Promise<string> {
        return this.datasource.confirmAccount(token);
    }

    resendConfirmationToken(): Promise<void> {
        return this.datasource.resendConfirmationToken();
    }

    requestPasswordReset(email: string): Promise<void> {
        return this.datasource.requestPasswordReset(email);
    }

    resetPassword(payload: ResetPasswordPayload): Promise<string> {
        return this.datasource.resetPassword(payload);
    }
}
