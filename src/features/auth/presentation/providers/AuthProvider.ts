import { tokenStorage } from '@/config/http/tokenStorage';
import type { AuthRepository } from '../../domain/repositories/AuthRepository';
import type { AuthUser, LoginForm, RegisterForm } from '../../domain/types/types';

export class AuthProvider {
    constructor(private readonly repository: AuthRepository) {}

    async login(payload: LoginForm): Promise<AuthUser> {
        const session = await this.repository.login(payload);
        tokenStorage.save(session);
        return session.user;
    }

    async register(payload: RegisterForm): Promise<AuthUser> {
        const session = await this.repository.register(payload);
        tokenStorage.save(session);
        return session.user;
    }

    logout(): void {
        tokenStorage.clear();
    }
}
