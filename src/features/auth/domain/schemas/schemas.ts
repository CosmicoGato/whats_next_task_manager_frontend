import { z } from 'zod';

export const AuthUserSchema = z.object({
    id: z.string(),
});

export const AuthSessionSchema = z.object({
    token: z.string(),
    user: AuthUserSchema,
});
