import type { z } from 'zod';
import type { AuthSessionSchema, AuthUserSchema } from '../schemas/schemas';

export type AuthUser = z.infer<typeof AuthUserSchema>;
export type AuthSession = z.infer<typeof AuthSessionSchema>;

export type LoginForm = {
    email: string;
    password: string;
};

export type RegisterPayload = {
    name: string;
    email: string;
    password: string;
};

export type RegisterForm = RegisterPayload & {
    passwordConfirmation: string;
};

export type ConfirmAccountForm = {
    token: string;
};

export type ForgotPasswordForm = {
    email: string;
};

export type ResetPasswordPayload = {
    email: string;
    token: string;
    password: string;
};

export type ResetPasswordForm = ResetPasswordPayload & {
    passwordConfirmation: string;
};
