import type { FieldValues, Path, RegisterOptions } from 'react-hook-form';

type Rules<T extends FieldValues> = RegisterOptions<T, Path<T>>;

/** Rules mirror the backend DTOs (CreateProjectDto, UpdateProjectDto, CreateTaskDto, CreateCommentDto). */
export const rules = {
    projectName: <T extends FieldValues>(): Rules<T> => ({
        required: 'Escribe el nombre del proyecto',
        validate: (value: string) => value.trim().length >= 10 || 'El nombre debe tener al menos 10 caracteres',
    }),

    projectDescription: <T extends FieldValues>(): Rules<T> => ({
        validate: (value: string) => value.trim().length > 0 || 'Describe de qué trata el proyecto',
    }),

    taskTitle: <T extends FieldValues>(): Rules<T> => ({
        validate: (value: string) => value.trim().length > 0 || 'Escribe el título de la tarea',
        maxLength: { value: 120, message: 'Usa como máximo 120 caracteres' },
    }),

    taskDescription: <T extends FieldValues>(): Rules<T> => ({
        validate: (value: string) => value.trim().length > 0 || 'Describe la tarea',
    }),

    comment: <T extends FieldValues>(): Rules<T> => ({
        validate: (value: string) => value.trim().length > 0 || 'Escribe un comentario',
    }),
};
