import { useState } from 'react';
import type { DragEvent, KeyboardEvent } from 'react';
import { STATUS_DOTS, STATUS_LABELS, TASK_DRAG_TYPE, TASK_STATUSES } from '../labels';
import { TaskCard } from './TaskCard';
import type { ProjectTask, TaskStatus, TasksByStatus } from '../../domain/types/types';

/** Column counter badge, in the column's status color. */
const COUNT_TONES: Record<TaskStatus, string> = {
    pending: 'bg-now-400/15 text-now-600 ring-now-400/40 dark:text-now-300',
    in_progress: 'bg-plum-100 text-plum-800 ring-plum-200 dark:bg-plum-500/15 dark:text-plum-200 dark:ring-plum-500/30',
    finished: 'bg-mist-100 text-mist-500 ring-mist-200 dark:bg-mist-800 dark:text-mist-400 dark:ring-mist-700',
};

const EMPTY_HINTS: Record<TaskStatus, string> = {
    pending: 'Crea una con «Nueva tarea».',
    in_progress: 'Nada en curso por ahora.',
    finished: 'Aún no hay tareas terminadas.',
};

type Props = {
    /** `undefined` while loading: renders skeleton columns. */
    tasks?: TasksByStatus;
    /** Called when a task is dropped on (or arrow-keyed into) another column. Omit for a read-only board. */
    onMoveTask?: (task: ProjectTask, status: TaskStatus) => void;
    /** Called on click / Enter on a card: opens its detail. */
    onOpenTask?: (task: ProjectTask) => void;
};

export function TaskBoard({ tasks, onMoveTask, onOpenTask }: Props) {
    const [dragged, setDragged] = useState<ProjectTask | null>(null);
    const [overStatus, setOverStatus] = useState<TaskStatus | null>(null);
    const [focusTaskId, setFocusTaskId] = useState<string | null>(null);

    const movable = Boolean(tasks && onMoveTask);
    const canDropOn = (status: TaskStatus) => dragged !== null && dragged.status !== status;

    const startDrag = (task: ProjectTask) => {
        setFocusTaskId(null);
        setDragged(task);
    };

    const endDrag = () => {
        setDragged(null);
        setOverStatus(null);
    };

    const handleDragOver = (event: DragEvent<HTMLElement>, status: TaskStatus) => {
        if (!canDropOn(status) || !event.dataTransfer.types.includes(TASK_DRAG_TYPE)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        if (overStatus !== status) setOverStatus(status);
    };

    const handleDragLeave = (event: DragEvent<HTMLElement>, status: TaskStatus) => {
        // Moving between children of the column also fires dragleave: only clear when the pointer really left it.
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        if (overStatus === status) setOverStatus(null);
    };

    const handleDrop = (event: DragEvent<HTMLElement>, status: TaskStatus) => {
        event.preventDefault();
        const task = dragged;
        endDrag();
        if (task && task.status !== status) onMoveTask?.(task, status);
    };

    /** Enter / Space open the focused card; ← / → move it to the previous / next column. */
    const handleCardKeyDown = (event: KeyboardEvent<HTMLLIElement>, task: ProjectTask) => {
        if (event.target !== event.currentTarget) return;
        if ((event.key === 'Enter' || event.key === ' ') && onOpenTask) {
            event.preventDefault();
            onOpenTask(task);
            return;
        }
        if (!onMoveTask) return;
        const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        const target = TASK_STATUSES[TASK_STATUSES.indexOf(task.status) + step];
        if (!step || !target) return;
        event.preventDefault();
        setFocusTaskId(task.id);
        onMoveTask(task, target);
    };

    return (
        <div className="grid items-start gap-4 md:grid-cols-3" aria-busy={!tasks}>
            {TASK_STATUSES.map((status) => {
                const column = tasks?.[status];
                const headingId = `column-${status}`;
                const droppable = canDropOn(status);
                const isOver = droppable && overStatus === status;

                return (
                    <section
                        key={status}
                        aria-labelledby={headingId}
                        onDragOver={movable ? (event) => handleDragOver(event, status) : undefined}
                        onDragLeave={movable ? (event) => handleDragLeave(event, status) : undefined}
                        onDrop={movable ? (event) => handleDrop(event, status) : undefined}
                        className={`flex min-w-0 flex-col rounded-xl border transition-colors ${
                            isOver
                                ? 'border-plum-400 bg-plum-50 ring-2 ring-plum-400/30 dark:border-plum-400 dark:bg-plum-500/10'
                                : droppable
                                  ? 'border-dashed border-plum-300 bg-mist-50/70 dark:border-plum-500/50 dark:bg-mist-900/40'
                                  : 'border-mist-200 bg-mist-50/70 dark:border-mist-800 dark:bg-mist-900/40'
                        }`}
                    >
                        <header className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-3">
                            <h3 id={headingId} className="flex items-center gap-2 text-sm font-semibold text-mist-800 dark:text-mist-100">
                                <i className={`h-2 w-2 rounded-full ${STATUS_DOTS[status]}`} aria-hidden="true" />
                                {STATUS_LABELS[status]}
                            </h3>
                            {column && (
                                <span className={`rounded-full px-2 py-0.5 font-mono text-xs font-semibold ring-1 ring-inset ${COUNT_TONES[status]}`}>
                                    {column.length}
                                </span>
                            )}
                        </header>

                        <div className="min-h-24 px-2.5 pb-2.5">
                            {!column ? (
                                <ul className="flex flex-col gap-2 motion-safe:animate-pulse">
                                    {Array.from({ length: 2 }, (_, i) => (
                                        <li key={i} className="flex flex-col gap-2 rounded-lg border border-mist-200 bg-white p-3.5 dark:border-mist-800 dark:bg-mist-900">
                                            <span className="h-4 w-2/3 rounded bg-mist-200 dark:bg-mist-800" />
                                            <span className="h-3 w-full rounded bg-mist-100 dark:bg-mist-800/60" />
                                        </li>
                                    ))}
                                </ul>
                            ) : column.length === 0 ? (
                                <p
                                    className={`rounded-lg border border-dashed px-3 py-6 text-center text-sm transition-colors ${
                                        isOver
                                            ? 'border-plum-400 text-plum-700 dark:border-plum-400 dark:text-plum-200'
                                            : 'border-mist-300 text-mist-500 dark:border-mist-700 dark:text-mist-400'
                                    }`}
                                >
                                    {isOver ? `Soltar en «${STATUS_LABELS[status]}»` : EMPTY_HINTS[status]}
                                </p>
                            ) : (
                                <ul className="flex flex-col gap-2">
                                    {column.map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            movable={movable}
                                            dragging={dragged?.id === task.id}
                                            autoFocus={focusTaskId === task.id}
                                            onDragStart={startDrag}
                                            onDragEnd={endDrag}
                                            onKeyDown={handleCardKeyDown}
                                            onOpen={onOpenTask}
                                        />
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
