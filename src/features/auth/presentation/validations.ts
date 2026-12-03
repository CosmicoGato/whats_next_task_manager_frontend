import type { FieldValues, Path, RegisterOptions } from 'react-hook-form';

type Rules<T extends FieldValues> = RegisterOptions<T, Path<T>>;

/** Rules mirror the backend DTOs (RegisterDto, LoginDto, ConfirmUserDto, RecoverPasswordDto). */
export const rules = {
    name: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe tu nombre completo',
        validate: (value: string) => value.trim().length >= 10 || 'El nombre debe tener al menos 10 caracteres',
    }),

    email: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe tu correo electrónico',
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Escribe un correo válido, como nombre@empresa.com' },
    }),

    currentPassword: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe tu contraseña',
    }),

    newPassword: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe una contraseña',
        minLength: { value: 6, message: 'Usa al menos 6 caracteres' },
        maxLength: { value: 50, message: 'Usa como máximo 50 caracteres' },
    }),

    passwordConfirmation: <T extends FieldValues>(getPassword: () => string): Rules<T> => ({
        required: 'Repite la contraseña',
        validate: (value: string) => value === getPassword() || 'Las contraseñas no coinciden',
    }),

    code: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe el código de 6 caracteres',
        pattern: { value: /^[A-Z0-9]{6}$/, message: 'El código tiene 6 letras o números' },
    }),
};
