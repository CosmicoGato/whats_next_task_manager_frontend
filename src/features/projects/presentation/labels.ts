import type { TaskPriority, TaskStatus } from '../domain/types/types';

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta',
};

export const STATUS_LABELS: Record<TaskStatus, string> = {
    pending: 'Pendiente',
    in_progress: 'En curso',
    finished: 'Terminada',
};

/** Status colors: `now` (amber) marks what comes next, `plum` what is in progress, `mist` what is done. */
export const STATUS_DOTS: Record<TaskStatus, string> = {
    pending: 'bg-now-400',
    in_progress: 'bg-plum-500',
    finished: 'bg-mist-400 dark:bg-mist-500',
};

export const PRIORITY_DOTS: Record<TaskPriority, string> = {
    low: 'bg-mist-300 dark:bg-mist-600',
    medium: 'bg-plum-400',
    high: 'bg-red-500',
};

/** Kanban column order: the flow a task follows. */
export const TASK_STATUSES: TaskStatus[] = ['pending', 'in_progress', 'finished'];

/** MIME type set when a task card is dragged, so columns ignore foreign drags (files, text). */
export const TASK_DRAG_TYPE = 'application/x-task-id';

export const PRIORITY_OPTIONS = (Object.keys(PRIORITY_LABELS) as TaskPriority[]).map((value) => ({
    value,
    label: PRIORITY_LABELS[value],
}));

const dateFormatter = new Intl.DateTimeFormat('es', { day: '2-digit', month: 'short', year: 'numeric' });

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));

const dateTimeFormatter = new Intl.DateTimeFormat('es', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
});

export const formatDateTime = (iso: string) => dateTimeFormatter.format(new Date(iso));
