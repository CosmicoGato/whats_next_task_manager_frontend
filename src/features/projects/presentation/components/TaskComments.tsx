import { useEffect, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { MessageSquare, Pencil, SendHorizontal, Trash2 } from 'lucide-react';
import { useAuth } from '@/features/auth/auth';
import { Avatar, Button, TextAreaFormField, useNotification } from '@/features/shared/shared';
import { projectKeys, useProjects } from '../hooks/useProjects';
import { formatDateTime } from '../labels';
import { rules } from '../validations';
import type { TaskComment, TaskCommentForm } from '../../domain/types/types';

/** One comment at a time can be edited or awaiting delete confirmation. */
type Action = { commentId: string; kind: 'edit' | 'delete' } | null;

const EMPTY_COMMENT: TaskCommentForm = { comment: '' };

/** Ctrl/⌘ + Enter submits the textarea's form. */
const submitOnModEnter = (submit: () => void) => (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        submit();
    }
};

/** Task comments (`GET /tasks/getTaskComments/:id`) with create, edit and delete (`/comments`). Only the author may edit or delete. */
export function TaskComments({ taskId }: { taskId: string }) {
    const { getTaskComments } = useProjects();
    const { user } = useAuth();
    const [action, setAction] = useState<Action>(null);

    const commentsQuery = useQuery({
        queryKey: projectKeys.comments(taskId),
        queryFn: () => getTaskComments(taskId),
    });
    const comments = commentsQuery.data;

    return (
        <section aria-labelledby="task-comments-title" className="flex flex-col gap-4 border-t border-mist-100 pt-5 dark:border-mist-800">
            <h3 id="task-comments-title" className="field_label flex items-center gap-2">
                <MessageSquare size={14} aria-hidden="true" className="text-mist-400" />
                Comentarios
                {comments && <span className="font-mono text-xs font-normal text-mist-500">{comments.length}</span>}
            </h3>

            {commentsQuery.isError ? (
                <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 px-4 py-3 dark:bg-red-500/10"
                >
                    <p className="text-sm text-red-700 dark:text-red-300">
                        No pudimos cargar los comentarios. {commentsQuery.error.message}
                    </p>
                    <Button variant="secondary" onClick={() => commentsQuery.refetch()} loading={commentsQuery.isFetching}>
                        Reintentar
                    </Button>
                </div>
            ) : !comments ? (
                <div className="flex flex-col gap-4 motion-safe:animate-pulse" aria-busy="true" aria-label="Cargando comentarios">
                    {[0, 1].map((i) => (
                        <div key={i} className="flex gap-3">
                            <span className="h-8 w-8 shrink-0 rounded-full bg-mist-200 dark:bg-mist-800" />
                            <div className="flex flex-1 flex-col gap-2 pt-1">
                                <span className="h-3 w-1/3 rounded bg-mist-200 dark:bg-mist-800" />
                                <span className="h-3 w-3/4 rounded bg-mist-100 dark:bg-mist-800/60" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : comments.length === 0 ? (
                <p className="text-sm text-mist-500 dark:text-mist-400">Aún no hay comentarios. Deja el primero.</p>
            ) : (
                <ol className="flex flex-col gap-5">
                    {comments.map((comment) => (
                        <CommentItem
                            key={comment.id}
                            taskId={taskId}
                            comment={comment}
                            isOwn={comment.createrId === user?.id}
                            action={action?.commentId === comment.id ? action.kind : null}
                            onAction={(kind) => setAction(kind ? { commentId: comment.id, kind } : null)}
                        />
                    ))}
                </ol>
            )}

            <CommentComposer taskId={taskId} />
        </section>
    );
}

type ItemProps = {
    taskId: string;
    comment: TaskComment;
    isOwn: boolean;
    action: 'edit' | 'delete' | null;
    onAction: (kind: 'edit' | 'delete' | null) => void;
};

function CommentItem({ taskId, comment, isOwn, action, onAction }: ItemProps) {
    const { updateComment, deleteComment } = useProjects();
    const notification = useNotification();

    const update = useMutation({
        mutationFn: (text: string) => updateComment(taskId, comment.id, text),
        onSuccess: (message) => {
            notification.success(message);
            onAction(null);
        },
        onError: (error) => notification.error(error.message),
    });

    const deletion = useMutation({
        mutationFn: () => deleteComment(taskId, comment.id),
        onSuccess: (message) => notification.success(message),
        onError: (error) => {
            onAction(null);
            notification.error(error.message);
        },
    });

    const edited = Date.parse(comment.updatedAt) - Date.parse(comment.createdAt) > 1000;

    return (
        <li className="flex gap-3">
            <Avatar name={comment.createdBy} size="sm" />

            <div className="min-w-0 flex-1">
                <div className="flex min-h-8 flex-wrap items-center gap-x-2">
                    <span className="text-sm font-semibold text-mist-900 dark:text-mist-50">
                        {comment.createdBy}
                        {isOwn && <span className="ml-1 font-normal text-mist-500 dark:text-mist-400">(tú)</span>}
                    </span>
                    <time dateTime={comment.createdAt} className="font-mono text-[0.6875rem] text-mist-500 dark:text-mist-400">
                        {formatDateTime(comment.createdAt)}
                        {edited && ' · editado'}
                    </time>

                    {isOwn && action === null && (
                        <div className="ml-auto flex gap-0.5">
                            <IconButton label="Editar comentario" onClick={() => onAction('edit')}>
                                <Pencil size={14} aria-hidden="true" />
                            </IconButton>
                            <IconButton label="Eliminar comentario" danger onClick={() => onAction('delete')}>
                                <Trash2 size={14} aria-hidden="true" />
                            </IconButton>
                        </div>
                    )}
                </div>

                {action === 'edit' ? (
                    <CommentEditForm
                        comment={comment}
                        isPending={update.isPending}
                        onSubmit={update.mutate}
                        onCancel={() => onAction(null)}
                    />
                ) : (
                    <p className="mt-0.5 text-sm break-words whitespace-pre-line text-mist-700 dark:text-mist-300">{comment.comment}</p>
                )}

                {action === 'delete' && (
                    <div className="mt-3 flex flex-col gap-3 rounded-lg bg-red-50 p-3 sm:flex-row sm:items-center sm:justify-between dark:bg-red-500/10">
                        <p className="text-sm text-red-700 dark:text-red-300">¿Eliminar este comentario? No se puede deshacer.</p>
                        <div className="flex shrink-0 gap-2">
                            <Button variant="secondary" onClick={() => onAction(null)} disabled={deletion.isPending}>
                                Cancelar
                            </Button>
                            <Button variant="danger" onClick={() => deletion.mutate()} loading={deletion.isPending}>
                                Eliminar
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </li>
    );
}

type IconButtonProps = {
    label: string;
    danger?: boolean;
    onClick: () => void;
    children: ReactNode;
};

function IconButton({ label, danger = false, onClick, children }: IconButtonProps) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-mist-400 transition-colors dark:text-mist-500 ${
                danger
                    ? 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400'
                    : 'hover:bg-mist-100 hover:text-mist-800 dark:hover:bg-mist-800 dark:hover:text-mist-100'
            }`}
        >
            {children}
        </button>
    );
}

type EditProps = {
    comment: TaskComment;
    isPending: boolean;
    onSubmit: (text: string) => void;
    onCancel: () => void;
};

function CommentEditForm({ comment, isPending, onSubmit, onCancel }: EditProps) {
    const {
        register,
        handleSubmit,
        setFocus,
        formState: { errors },
    } = useForm<TaskCommentForm>({ defaultValues: { comment: comment.comment } });

    useEffect(() => setFocus('comment'), [setFocus]);

    const submit = handleSubmit(({ comment: text }) => {
        if (text.trim() === comment.comment) return onCancel();
        onSubmit(text.trim());
    });

    return (
        <form className="mt-2 flex flex-col gap-3" onSubmit={submit} onKeyDown={submitOnModEnter(submit)} noValidate>
            <TextAreaFormField<TaskCommentForm>
                name="comment"
                id={`edit-comment-${comment.id}`}
                label="Editar comentario"
                rows={3}
                register={register}
                validation={rules.comment()}
                errorMessage={errors.comment?.message}
            />
            <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>
                    Cancelar
                </Button>
                <Button type="submit" loading={isPending}>
                    {isPending ? 'Guardando…' : 'Guardar'}
                </Button>
            </div>
        </form>
    );
}

function CommentComposer({ taskId }: { taskId: string }) {
    const { addComment } = useProjects();
    const notification = useNotification();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TaskCommentForm>({ defaultValues: EMPTY_COMMENT });

    const creation = useMutation({
        mutationFn: (text: string) => addComment(taskId, text),
        onSuccess: () => {
            notification.success('Comentario agregado');
            reset(EMPTY_COMMENT);
        },
        onError: (error) => notification.error(error.message),
    });

    const submit = handleSubmit(({ comment }) => creation.mutate(comment.trim()));

    return (
        <form className="flex flex-col gap-3" onSubmit={submit} onKeyDown={submitOnModEnter(submit)} noValidate>
            <TextAreaFormField<TaskCommentForm>
                name="comment"
                id={`new-comment-${taskId}`}
                label="Nuevo comentario"
                placeholder="Escribe un comentario…"
                rows={2}
                register={register}
                validation={rules.comment()}
                errorMessage={errors.comment?.message}
            />
            <div className="flex items-center justify-end gap-3">
                <span className="hidden font-mono text-[0.6875rem] text-mist-400 sm:inline dark:text-mist-500">Ctrl + Enter</span>
                <Button type="submit" loading={creation.isPending} icon={<SendHorizontal size={16} aria-hidden="true" />}>
                    {creation.isPending ? 'Enviando…' : 'Comentar'}
                </Button>
            </div>
        </form>
    );
}
