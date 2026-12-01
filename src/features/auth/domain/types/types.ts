import type { z } from 'zod';
import type { AuthSessionSchema, AuthUserSchema } from '../schemas/schemas';

export type AuthUser = z.infer<typeof AuthUserSchema>;
export type AuthSession = z.infer<typeof AuthSessionSchema>;

export type LoginForm = {
    username: string;
    password: string;
};

export type RegisterForm = {
    username: string;
    password: string;
};
