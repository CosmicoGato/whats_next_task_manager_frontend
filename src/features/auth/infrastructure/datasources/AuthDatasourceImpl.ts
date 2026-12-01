import type { AxiosInstance } from 'axios';
import { authConfig } from '@/config/auth.config';
import { toDomainError } from '@/features/shared/infrastructure/utils/errors';
import { parseResponse } from '@/features/shared/infrastructure/utils/parseResponse';
import { AuthDatasource } from '../../domain/datasources/AuthDatasource';
import { AuthUserResponseSchema, MessageResponseSchema } from '../../domain/schemas/schemas';
import type { AuthSession, LoginForm, RegisterPayload, ResetPasswordPayload } from '../../domain/types/types';

const { endpoints } = authConfig;

function toSession(data: unknown): AuthSession {
    const { token, ...user } = parseResponse(AuthUserResponseSchema, data);
    return { token, user };
}

export class AuthDatasourceImpl implements AuthDatasource {
    constructor(private readonly api: AxiosInstance) {}

    private async request<T>(call: () => Promise<T>): Promise<T> {
        try {
            return await call();
        } catch (error) {
            throw toDomainError(error);
        }
    }

    login(payload: LoginForm): Promise<AuthSession> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.login, payload);
            return toSession(data);
        });
    }

    register(payload: RegisterPayload): Promise<AuthSession> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.register, payload);
            return toSession(data);
        });
    }

    checkStatus(): Promise<AuthSession> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.checkStatus);
            return toSession(data);
        });
    }

    confirmAccount(token: string): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.confirmUser, { token });
            return parseResponse(MessageResponseSchema, data);
        });
    }

    resendConfirmationToken(): Promise<void> {
        return this.request(async () => {
            await this.api.post(endpoints.newToken);
        });
    }

    requestPasswordReset(email: string): Promise<void> {
        return this.request(async () => {
            await this.api.post(endpoints.newPasswordToken, { email });
        });
    }

    resetPassword(payload: ResetPasswordPayload): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.recoverPassword, payload);
            return parseResponse(MessageResponseSchema, data);
        });
    }
}
