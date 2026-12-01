import type { AuthDatasource } from '../../domain/datasources/AuthDatasource';
import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { AuthSession, LoginForm, RegisterForm } from '../../domain/types/types';

export class AuthRepositoryImpl implements AuthRepository {
    constructor(private readonly datasource: AuthDatasource) {}

    login(payload: LoginForm): Promise<AuthSession> {
        return this.datasource.login(payload);
    }

    register(payload: RegisterForm): Promise<AuthSession> {
        return this.datasource.register(payload);
    }
}
