import { isAxiosError } from 'axios';
import {
    BadRequestError,
    DomainError,
    ForbiddenError,
    NetworkError,
    NotFoundError,
    ServerError,
    UnauthorizedError,
} from '../../domain/errors/errors';

const DEFAULT_MESSAGES: Record<number, string> = {
    400: 'Solicitud inválida',
    401: 'Sesión no válida',
    403: 'No tienes permiso para realizar esta acción',
    404: 'Recurso no encontrado',
    422: 'Información no válida',
    500: 'Error interno del servidor',
};

function extractMessage(data: unknown): string | undefined {
    if (!data || typeof data !== 'object') return undefined;
    const body = data as { message?: unknown; error?: unknown };
    if (typeof body.message === 'string' && body.message) return body.message;
    // class-validator responses send one message per invalid field
    if (Array.isArray(body.message) && body.message.length) return body.message.join('. ');
    if (typeof body.error === 'string' && body.error) return body.error;
    return undefined;
}

export function toDomainError(error: unknown, fallback = 'Error no controlado'): DomainError {
    if (error instanceof DomainError) return error;

    if (isAxiosError(error)) {
        if (!error.response) return new NetworkError('No se pudo conectar con el servidor');

        const status = error.response.status;
        const message = extractMessage(error.response.data) ?? DEFAULT_MESSAGES[status] ?? fallback;

        if (status === 400 || status === 422) return new BadRequestError(message, status);
        if (status === 401) return new UnauthorizedError(message, status);
        if (status === 403) return new ForbiddenError(message, status);
        if (status === 404) return new NotFoundError(message, status);
        if (status >= 500) return new ServerError(message, status);
        return new DomainError(message, status);
    }

    return new DomainError(fallback);
}
