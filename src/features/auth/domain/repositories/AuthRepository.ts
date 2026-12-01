import type { AuthSession, LoginForm, RegisterPayload, ResetPasswordPayload } from '../types/types';

export abstract class AuthRepository {
    abstract login(payload: LoginForm): Promise<AuthSession>;
    abstract register(payload: RegisterPayload): Promise<AuthSession>;
    abstract checkStatus(): Promise<AuthSession>;
    abstract confirmAccount(token: string): Promise<string>;
    abstract resendConfirmationToken(): Promise<void>;
    abstract requestPasswordReset(email: string): Promise<void>;
    abstract resetPassword(payload: ResetPasswordPayload): Promise<string>;
}
