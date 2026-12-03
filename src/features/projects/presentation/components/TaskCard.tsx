import type { DragEvent, KeyboardEvent } from 'react';
import { PRIORITY_DOTS, PRIORITY_LABELS, TASK_DRAG_TYPE, formatDate } from '../labels';
import type { ProjectTask } from '../../domain/types/types';

type Props = {
    task: ProjectTask;
    /** Enables drag and arrow-key moves. Off while the board is loading. */
    movable?: boolean;
    /** Rendered faded while it is being dragged. */
    dragging?: boolean;
    /** Takes focus on mount: keeps keyboard focus on a card that just changed column. */
    autoFocus?: boolean;
    onDragStart?: (task: ProjectTask) => void;
    onDragEnd?: () => void;
    onKeyDown?: (event: KeyboardEvent<HTMLLIElement>, task: ProjectTask) => void;
    /** Opens the task detail on click. */
    onOpen?: (task: ProjectTask) => void;
};

export function TaskCard({ task, movable = false, dragging = false, autoFocus = false, onDragStart, onDragEnd, onKeyDown, onOpen }: Props) {
    const finished = task.status === 'finished';
    const focusable = movable || Boolean(onOpen);

    const handleDragStart = (event: DragEvent<HTMLLIElement>) => {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData(TASK_DRAG_TYPE, task.id);
        event.dataTransfer.setData('text/plain', task.title);
        onDragStart?.(task);
    };

    return (
        <li
            ref={autoFocus ? (el) => el?.focus() : undefined}
            draggable={movable}
            tabIndex={focusable ? 0 : undefined}
            aria-roledescription={movable ? 'tarea movible' : undefined}
            aria-haspopup={onOpen ? 'dialog' : undefined}
            aria-keyshortcuts={movable ? 'Enter ArrowLeft ArrowRight' : onOpen ? 'Enter' : undefined}
            onDragStart={movable ? handleDragStart : undefined}
            onDragEnd={movable ? onDragEnd : undefined}
            onKeyDown={focusable && onKeyDown ? (event) => onKeyDown(event, task) : undefined}
            onClick={onOpen ? () => onOpen(task) : undefined}
            className={`rounded-lg border border-mist-200 bg-white p-3.5 shadow-xs transition-[opacity,box-shadow,border-color] dark:border-mist-800 dark:bg-mist-900 ${
                focusable ? 'cursor-pointer hover:border-mist-300 hover:shadow-sm dark:hover:border-mist-700' : ''
            } ${movable ? 'active:cursor-grabbing' : ''} ${dragging ? 'opacity-40' : ''}`}
        >
            <p
                className={`font-medium break-words ${
                    finished ? 'text-mist-500 line-through decoration-mist-300 dark:decoration-mist-600' : 'text-mist-900 dark:text-mist-50'
                }`}
            >
                {task.title}
            </p>
            {task.description && (
                <p className="mt-1 line-clamp-3 text-sm break-words text-mist-600 dark:text-mist-400">{task.description}</p>
            )}

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-mist-100 pt-2.5 dark:border-mist-800">
                <span className="flex items-center gap-1.5 text-xs text-mist-500 dark:text-mist-400">
                    <i className={`h-2 w-2 rounded-full ${PRIORITY_DOTS[task.priority]}`} aria-hidden="true" />
                    Prioridad {PRIORITY_LABELS[task.priority].toLowerCase()}
                </span>
                <time dateTime={task.createdAt} className="font-mono text-[0.6875rem] text-mist-400 dark:text-mist-500">
                    {formatDate(task.createdAt)}
                </time>
            </div>
        </li>
    );
}
