import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { SelectFormField, TextAreaFormField, TextFormField } from '@/features/shared/shared';
import { PRIORITY_OPTIONS } from '../labels';
import { rules } from '../validations';
import type { ProjectTaskForm } from '../../domain/types/types';

type Props = {
    register: UseFormRegister<ProjectTaskForm>;
    errors: FieldErrors<ProjectTaskForm>;
    /** Prefixes the field ids so two task forms can share a page. */
    idPrefix: string;
};

/** Title, description and priority: the fields of CreateTaskDto / UpdateTaskDto. */
export function TaskFields({ register, errors, idPrefix }: Props) {
    return (
        <>
            <TextFormField<ProjectTaskForm>
                name="title"
                id={`${idPrefix}-title`}
                label="Título"
                placeholder="Diseñar el modelo de datos"
                register={register}
                validation={rules.taskTitle()}
                errorMessage={errors.title?.message}
            />

            <TextAreaFormField<ProjectTaskForm>
                name="description"
                id={`${idPrefix}-description`}
                label="Descripción"
                placeholder="¿Qué hay que hacer?"
                rows={3}
                register={register}
                validation={rules.taskDescription()}
                errorMessage={errors.description?.message}
            />

            <SelectFormField<ProjectTaskForm>
                name="priority"
                id={`${idPrefix}-priority`}
                label="Prioridad"
                options={PRIORITY_OPTIONS}
                register={register}
                errorMessage={errors.priority?.message}
            />
        </>
    );
}
