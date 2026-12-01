import type { AxiosInstance } from 'axios';
import { authConfig } from '@/config/auth.config';
import { toDomainError } from '@/features/shared/infrastructure/utils/errors';
import { parseResponse } from '@/features/shared/infrastructure/utils/parseResponse';
import { AuthDatasource } from '../../domain/datasources/AuthDatasource';
import { AuthSessionSchema } from '../../domain/schemas/schemas';
import type { AuthSession, LoginForm, RegisterForm } from '../../domain/types/types';

export class AuthDatasourceImpl implements AuthDatasource {
    constructor(private readonly api: AxiosInstance) {}

    async login(payload: LoginForm): Promise<AuthSession> {
        try {
            const { data } = await this.api.post(authConfig.endpoints.login, payload);
            return parseResponse(AuthSessionSchema, data);
        } catch (error) {
            throw toDomainError(error);
        }
    }

    async register(payload: RegisterForm): Promise<AuthSession> {
        try {
            const { data } = await this.api.post(authConfig.endpoints.register, payload);
            return parseResponse(AuthSessionSchema, data);
        } catch (error) {
            throw toDomainError(error);
        }
    }
}
