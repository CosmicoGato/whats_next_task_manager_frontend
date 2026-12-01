import type { AuthSession, LoginForm, RegisterForm } from '../types/types';

export abstract class AuthDatasource {
    abstract login(payload: LoginForm): Promise<AuthSession>;
    abstract register(payload: RegisterForm): Promise<AuthSession>;
}
