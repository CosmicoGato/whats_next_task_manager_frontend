import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import { Button, Modal, useNotification } from '@/features/shared/shared';
import { projectKeys, useProjects } from '../hooks/useProjects';
import { PRIORITY_DOTS, PRIORITY_LABELS, STATUS_DOTS, STATUS_LABELS, TASK_STATUSES, formatDate } from '../labels';
import { StateMessage } from './StateMessage';
import { TaskComments } from './TaskComments';
import { TaskFields } from './TaskFields';
import type { ProjectTask, ProjectTaskForm, TaskStatus } from '../../domain/types/types';

type Mode = 'view' | 'edit' | 'delete';

type Props = {
    projectId: string;
    /** Task to show; `null` keeps the dialog closed. */
    taskId: string | null;
    /** The same task as the board has it: shown while `GET /tasks/:id` loads, and its (optimistic) status wins. */
    boardTask?: ProjectTask;
    onChangeStatus: (task: ProjectTask, status: TaskStatus) => void;
    onClose: () => void;
};

/** Task detail (`GET /tasks/:id`) with edit (`PATCH`), delete (`DELETE`), a status picker and comments. */
export function TaskDialog({ projectId, taskId, boardTask, onChangeStatus, onClose }: Props) {
    const { getTask, updateTask, deleteTask } = useProjects();
    const notification = useNotification();
    const [mode, setMode] = useState<Mode>('view');

    const taskQuery = useQuery({
        queryKey: projectKeys.task(taskId ?? ''),
        queryFn: () => getTask(taskId ?? ''),
        enabled: taskId !== null,
        placeholderData: boardTask,
    });

    const close = () => {
        setMode('view');
        onClose();
    };

    const update = useMutation({
        mutationFn: (payload: ProjectTaskForm) => updateTask(projectId, taskId ?? '', payload),
        onSuccess: () => {
            notification.success('Tarea actualizada');
            setMode('view');
        },
        onError: (error) => notification.error(error.message),
    });

    const deletion = useMutation({
        mutationFn: () => deleteTask(projectId, taskId ?? ''),
        onSuccess: (message) => {
            notification.success(message);
            close();
        },
        onError: (error) => {
            setMode('view');
            notification.error(error.message);
        },
    });

    const fetched = taskQuery.data;
    const task = fetched && boardTask ? { ...fetched, status: boardTask.status } : fetched;
    const busy = update.isPending || deletion.isPending;

    const title = !task
        ? 'Tarea'
        : mode === 'edit'
          ? 'Editar tarea'
          : mode === 'delete'
            ? '¿Eliminar esta tarea?'
            : task.title;
    const description =
        task && mode === 'delete' ? `Se eliminará «${task.title}» de forma permanente. Esta acción no se puede deshacer.` : undefined;

    return (
        <Modal open={taskId !== null} title={title} description={description} locked={busy} focusFirstField={false} className="max-w-xl" onClose={close}>
            {!task ? (
                taskQuery.isError ? (
                    <StateMessage
                        tone="error"
                        icon={<AlertTriangle size={20} aria-hidden="true" />}
                        title="No pudimos cargar la tarea"
                        description={taskQuery.error.message}
                        action={
                            <Button variant="secondary" onClick={() => taskQuery.refetch()} loading={taskQuery.isFetching}>
                                Reintentar
                            </Button>
                        }
                    />
                ) : (
                    <div className="flex flex-col gap-3 motion-safe:animate-pulse" aria-busy="true">
                        <span className="h-4 w-1/3 rounded bg-mist-200 dark:bg-mist-800" />
                        <span className="h-16 w-full rounded bg-mist-100 dark:bg-mist-800/60" />
                    </div>
                )
            ) : mode === 'edit' ? (
                <TaskEditForm task={task} isPending={update.isPending} onSubmit={update.mutate} onCancel={() => setMode('view')} />
            ) : mode === 'delete' ? (
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button variant="secondary" onClick={() => setMode('view')} disabled={deletion.isPending}>
                        Cancelar
                    </Button>
                    <Button variant="danger" onClick={() => deletion.mutate()} loading={deletion.isPending}>
                        Eliminar tarea
                    </Button>
                </div>
            ) : (
                <TaskDetailView
                    task={task}
                    onChangeStatus={(status) => onChangeStatus(task, status)}
                    onEdit={() => setMode('edit')}
                    onDelete={() => setMode('delete')}
                />
            )}
        </Modal>
    );
}

type DetailProps = {
    task: ProjectTask;
    onChangeStatus: (status: TaskStatus) => void;
    onEdit: () => void;
    onDelete: () => void;
};

function TaskDetailView({ task, onChangeStatus, onEdit, onDelete }: DetailProps) {
    return (
        <div className="flex flex-col gap-5">
            <p className="font-mono text-[0.6875rem] tracking-wider text-mist-500 uppercase dark:text-mist-400">
                Creada {formatDate(task.createdAt)} · Actualizada {formatDate(task.updatedAt)}
            </p>

            <p className="text-[0.9375rem] break-words whitespace-pre-line text-mist-700 dark:text-mist-300">{task.description}</p>

            <dl className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-6">
                <dt className="field_label">Prioridad</dt>
                <dd className="flex items-center gap-2 text-sm text-mist-700 dark:text-mist-300">
                    <i className={`h-2 w-2 rounded-full ${PRIORITY_DOTS[task.priority]}`} aria-hidden="true" />
                    {PRIORITY_LABELS[task.priority]}
                </dd>

                <dt id="task-status-label" className="field_label">
                    Estado
                </dt>
                <dd>
                    <div
                        role="group"
                        aria-labelledby="task-status-label"
                        className="inline-flex flex-wrap gap-1 rounded-lg bg-mist-100 p-1 dark:bg-mist-800"
                    >
                        {TASK_STATUSES.map((status) => {
                            const current = task.status === status;
                            return (
                                <button
                                    key={status}
                                    type="button"
                                    aria-pressed={current}
                                    onClick={() => !current && onChangeStatus(status)}
                                    className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors ${
                                        current
                                            ? 'bg-white text-mist-900 shadow-xs dark:bg-mist-950 dark:text-mist-50'
                                            : 'text-mist-500 hover:text-mist-800 dark:text-mist-400 dark:hover:text-mist-100'
                                    }`}
                                >
                                    <i className={`h-1.5 w-1.5 rounded-full ${STATUS_DOTS[status]}`} aria-hidden="true" />
                                    {STATUS_LABELS[status]}
                                </button>
                            );
                        })}
                    </div>
                </dd>
            </dl>

            <div className="mt-1 flex flex-col-reverse gap-2 border-t border-mist-100 pt-5 sm:flex-row sm:justify-between dark:border-mist-800">
                <Button variant="danger" icon={<Trash2 size={16} aria-hidden="true" />} onClick={onDelete}>
                    Eliminar
                </Button>
                <Button variant="secondary" icon={<Pencil size={16} aria-hidden="true" />} onClick={onEdit}>
                    Editar
                </Button>
            </div>

            <TaskComments taskId={task.id} />
        </div>
    );
}

type EditProps = {
    task: ProjectTask;
    isPending: boolean;
    onSubmit: (payload: ProjectTaskForm) => void;
    onCancel: () => void;
};

function TaskEditForm({ task, isPending, onSubmit, onCancel }: EditProps) {
    const {
        register,
        handleSubmit,
        setFocus,
        formState: { errors },
    } = useForm<ProjectTaskForm>({
        defaultValues: { title: task.title, description: task.description, priority: task.priority },
    });

    useEffect(() => setFocus('title'), [setFocus]);

    const submit = ({ title, description, priority }: ProjectTaskForm) =>
        onSubmit({ title: title.trim(), description: description.trim(), priority });

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(submit)} noValidate>
            <TaskFields register={register} errors={errors} idPrefix="edit-task" />

            <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>
                    Cancelar
                </Button>
                <Button type="submit" loading={isPending}>
                    {isPending ? 'Guardando…' : 'Guardar cambios'}
                </Button>
            </div>
        </form>
    );
}
