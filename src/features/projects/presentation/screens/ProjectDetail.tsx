import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button, ConfirmDialog, Modal, useNotification } from '@/features/shared/shared';
import { paths, toPath } from '@/router/paths';
import { AddTaskForm } from '../components/AddTaskForm';
import { ProjectLoadError } from '../components/ProjectLoadError';
import { StateMessage } from '../components/StateMessage';
import { TaskBoard } from '../components/TaskBoard';
import { TaskDialog } from '../components/TaskDialog';
import { formatDate, TASK_STATUSES } from '../labels';
import { projectKeys, useProjects } from '../hooks/useProjects';
import type { TaskStatus } from '../../domain/types/types';

export function ProjectDetail() {
    const { projectId = '' } = useParams();
    const { getProject, getProjectTasks, deleteProject, changeTaskStatus, moveTaskInCache, restoreTasks, refreshTasks } = useProjects();
    const notification = useNotification();
    const navigate = useNavigate();
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [taskModalOpen, setTaskModalOpen] = useState(false);
    const [openTaskId, setOpenTaskId] = useState<string | null>(null);

    const projectQuery = useQuery({
        queryKey: projectKeys.detail(projectId),
        queryFn: () => getProject(projectId),
    });

    const tasksQuery = useQuery({
        queryKey: projectKeys.tasks(projectId),
        queryFn: () => getProjectTasks(projectId),
        enabled: projectQuery.isSuccess,
    });

    const deletion = useMutation({
        mutationFn: () => deleteProject(projectId),
        onSuccess: (message) => {
            notification.success(message);
            navigate(paths.projects, { replace: true });
        },
        onError: (error) => {
            setConfirmOpen(false);
            notification.error(error.message);
        },
    });

    /** Optimistic: the card jumps column at once and goes back if the API rejects the change. */
    const statusChange = useMutation({
        mutationFn: ({ taskId, status }: { taskId: string; status: TaskStatus }) => changeTaskStatus(taskId, status),
        onMutate: ({ taskId, status }) => moveTaskInCache(projectId, taskId, status),
        onSuccess: (message) => notification.success(message),
        onError: (error, _variables, previous) => {
            restoreTasks(projectId, previous);
            notification.error(error.message);
        },
        onSettled: () => refreshTasks(projectId),
    });

    if (projectQuery.isError) return <ProjectLoadError message={projectQuery.error.message} />;

    const project = projectQuery.data;
    const totalTasks = tasksQuery.data ? TASK_STATUSES.reduce((sum, status) => sum + tasksQuery.data[status].length, 0) : undefined;
    const openTask = tasksQuery.data && openTaskId
        ? TASK_STATUSES.flatMap((status) => tasksQuery.data[status]).find((task) => task.id === openTaskId)
        : undefined;
    const moveTask = (taskId: string, status: TaskStatus) => statusChange.mutate({ taskId, status });

    return (
        <div className="mx-auto max-w-7xl">
            <Link to={paths.projects} className="link_muted mb-6 inline-flex items-center gap-1.5 text-sm">
                <ArrowLeft size={16} aria-hidden="true" />
                Proyectos
            </Link>

            {!project ? (
                <div
                    className="mb-8 flex flex-col gap-3 border-b border-mist-200 pb-6 motion-safe:animate-pulse dark:border-mist-800"
                    aria-busy="true"
                >
                    <span className="h-7 w-1/2 rounded bg-mist-200 dark:bg-mist-800" />
                    <span className="h-4 w-3/4 rounded bg-mist-100 dark:bg-mist-800/60" />
                </div>
            ) : (
                <header className="mb-8 flex flex-col gap-5 border-b border-mist-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-mist-800">
                    <div className="min-w-0 flex-1">
                        <p className="font-mono text-[0.6875rem] tracking-wider text-mist-500 uppercase dark:text-mist-400">
                            Creado {formatDate(project.createdAt)} · Actualizado {formatDate(project.updatedAt)}
                        </p>
                        <h1 className="title mt-2 break-words">{project.name}</h1>
                        <p className="mt-2 max-w-2xl whitespace-pre-line text-mist-600 dark:text-mist-400">{project.description}</p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                        <Link
                            to={toPath.editProject(project.id)}
                            className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-mist-800 ring-1 ring-mist-200 transition-colors ring-inset hover:bg-mist-50 hover:ring-mist-300 dark:bg-mist-900 dark:text-mist-100 dark:ring-mist-700 dark:hover:bg-mist-800"
                        >
                            <Pencil size={16} aria-hidden="true" />
                            Editar
                        </Link>
                        <Button variant="danger" icon={<Trash2 size={16} aria-hidden="true" />} onClick={() => setConfirmOpen(true)}>
                            Eliminar
                        </Button>
                    </div>
                </header>
            )}

            <section aria-labelledby="tasks-title" className="min-w-0">
                <div className="mb-4 flex items-center justify-between gap-4">
                    <h2 id="tasks-title" className="font-display text-lg font-semibold tracking-tight text-mist-900 dark:text-mist-50">
                        Tareas
                        {totalTasks !== undefined && <span className="ml-2 font-mono text-xs font-normal text-mist-500">{totalTasks}</span>}
                    </h2>
                    {project && (
                        <Button icon={<Plus size={16} aria-hidden="true" />} onClick={() => setTaskModalOpen(true)}>
                            Nueva tarea
                        </Button>
                    )}
                </div>

                {tasksQuery.isError ? (
                    <StateMessage
                        tone="error"
                        icon={<AlertTriangle size={20} aria-hidden="true" />}
                        title="No pudimos cargar las tareas"
                        description={tasksQuery.error.message}
                        action={
                            <Button variant="secondary" onClick={() => tasksQuery.refetch()} loading={tasksQuery.isFetching}>
                                Reintentar
                            </Button>
                        }
                    />
                ) : (
                    <TaskBoard
                        tasks={tasksQuery.data}
                        onMoveTask={(task, status) => moveTask(task.id, status)}
                        onOpenTask={(task) => setOpenTaskId(task.id)}
                    />
                )}
            </section>

            {project && (
                <Modal open={taskModalOpen} title="Nueva tarea" className="max-w-lg" onClose={() => setTaskModalOpen(false)}>
                    <AddTaskForm projectId={project.id} onAdded={() => setTaskModalOpen(false)} onCancel={() => setTaskModalOpen(false)} />
                </Modal>
            )}

            <TaskDialog
                projectId={projectId}
                taskId={openTaskId}
                boardTask={openTask}
                onChangeStatus={(task, status) => moveTask(task.id, status)}
                onClose={() => setOpenTaskId(null)}
            />

            <ConfirmDialog
                open={confirmOpen}
                title="¿Eliminar este proyecto?"
                description={`Se eliminará «${project?.name ?? ''}» de forma permanente. Esta acción no se puede deshacer.`}
                confirmLabel="Eliminar proyecto"
                loading={deletion.isPending}
                onConfirm={() => deletion.mutate()}
                onClose={() => setConfirmOpen(false)}
            />
        </div>
    );
}
