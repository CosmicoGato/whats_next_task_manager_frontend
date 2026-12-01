import type { z } from 'zod';
import { InvalidResponseError } from '../../domain/errors/errors';

export function parseResponse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
    const result = schema.safeParse(data);
    if (result.success) return result.data;

    if (import.meta.env.DEV) {
        console.error('[parseResponse]', result.error.issues, data);
    }
    throw new InvalidResponseError('Información no válida');
}
