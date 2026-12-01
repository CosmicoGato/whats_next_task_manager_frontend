import { z } from 'zod';

export const AuthUserSchema = z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    isConfirmed: z.boolean(),
});

/** Response of login, register and check-status. */
export const AuthUserResponseSchema = AuthUserSchema.extend({
    token: z.string(),
});

export const AuthSessionSchema = z.object({
    token: z.string(),
    user: AuthUserSchema,
});

/** confirm-user and recover-password answer with a plain text message. */
export const MessageResponseSchema = z.string();
