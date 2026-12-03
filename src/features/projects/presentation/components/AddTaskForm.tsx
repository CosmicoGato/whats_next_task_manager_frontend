import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { Button, useNotification } from '@/features/shared/shared';
import { useProjects } from '../hooks/useProjects';
import { TaskFields } from './TaskFields';
import type { ProjectTaskForm } from '../../domain/types/types';

const EMPTY_TASK: ProjectTaskForm = { title: '', description: '', priority: 'low' };

type Props = {
    projectId: string;
    onAdded?: () => void;
    onCancel?: () => void;
};

/** Form body for the "Nueva tarea" modal; the modal supplies the title. */
export function AddTaskForm({ projectId, onAdded, onCancel }: Props) {
    const { addTask } = useProjects();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProjectTaskForm>({ defaultValues: EMPTY_TASK });

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: ProjectTaskForm) => addTask(projectId, payload),
        onSuccess: () => {
            notification.success('Tarea agregada');
            reset(EMPTY_TASK);
            onAdded?.();
        },
        onError: (error) => notification.error(error.message),
    });

    const onSubmit = ({ title, description, priority }: ProjectTaskForm) =>
        mutate({ title: title.trim(), description: description.trim(), priority });

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TaskFields register={register} errors={errors} idPrefix="new-task" />

            <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>
                    Cancelar
                </Button>
                <Button type="submit" loading={isPending} icon={<Plus size={16} aria-hidden="true" />}>
                    {isPending ? 'Agregando…' : 'Agregar tarea'}
                </Button>
            </div>
        </form>
    );
}
