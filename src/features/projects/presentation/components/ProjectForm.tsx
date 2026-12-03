import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button, TextAreaFormField, TextFormField } from '@/features/shared/shared';
import { rules } from '../validations';
import type { ProjectForm as ProjectFormValues } from '../../domain/types/types';

type Props = {
    defaultValues?: ProjectFormValues;
    submitLabel: string;
    pendingLabel: string;
    isPending: boolean;
    cancelTo: string;
    onSubmit: (values: ProjectFormValues) => void;
};

export function ProjectForm({
    defaultValues = { name: '', description: '' },
    submitLabel,
    pendingLabel,
    isPending,
    cancelTo,
    onSubmit,
}: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ProjectFormValues>({ defaultValues });

    const submit = ({ name, description }: ProjectFormValues) =>
        onSubmit({ name: name.trim(), description: description.trim() });

    return (
        <form className="card form" onSubmit={handleSubmit(submit)} noValidate>
            <div className="flex flex-col gap-4">
                <TextFormField<ProjectFormValues>
                    name="name"
                    label="Nombre del proyecto"
                    placeholder="Rediseño del sitio web"
                    register={register}
                    validation={rules.projectName()}
                    errorMessage={errors.name?.message}
                />

                <TextAreaFormField<ProjectFormValues>
                    name="description"
                    label="Descripción"
                    placeholder="¿Cuál es el objetivo y qué incluye?"
                    rows={5}
                    register={register}
                    validation={rules.projectDescription()}
                    errorMessage={errors.description?.message}
                />
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Link
                    to={cancelTo}
                    className="inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold text-mist-700 transition-colors hover:bg-mist-100 dark:text-mist-300 dark:hover:bg-mist-800"
                >
                    Cancelar
                </Link>
                <Button type="submit" loading={isPending}>
                    {isPending ? pendingLabel : submitLabel}
                </Button>
            </div>
        </form>
    );
}
