import { useQueryClient } from '@tanstack/react-query';
import { projectsConfig } from '@/config/projects.config';
import { projectRepositoryProvider } from '../providers/projectRepositoryProvider';
import type {
    ProjectForm,
    ProjectTaskForm,
    TaskComment,
    TasksByStatus,
    TaskStatus,
    UpdateProjectPayload,
    UpdateTaskPayload,
} from '../../domain/types/types';

export const projectKeys = {
    all: ['projects'] as const,
    lists: () => [...projectKeys.all, 'list'] as const,
    list: (page: number) => [...projectKeys.lists(), page] as const,
    detail: (id: string) => [...projectKeys.all, 'detail', id] as const,
    tasks: (id: string) => [...projectKeys.all, 'tasks', id] as const,
    /** A single task (`GET /tasks/:id`); keyed apart from its project's board. */
    taskDetails: () => [...projectKeys.all, 'task'] as const,
    task: (taskId: string) => [...projectKeys.taskDetails(), taskId] as const,
    /** A task's comments; kept outside `taskDetails()` so board refreshes don't refetch them. */
    comments: (taskId: string) => [...projectKeys.all, 'comments', taskId] as const,
};

export function useProjects() {
    const queryClient = useQueryClient();

    const getProjects = (page: number) =>
        projectRepositoryProvider.getProjects({ page, limit: projectsConfig.pageSize });

    const getProject = (id: string) => projectRepositoryProvider.getProject(id);

    const getProjectTasks = (id: string) => projectRepositoryProvider.getProjectTasks(id);

    const createProject = async (payload: ProjectForm) => {
        const project = await projectRepositoryProvider.createProject(payload);
        queryClient.setQueryData(projectKeys.detail(project.id), project);
        await queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
        return project;
    };

    const updateProject = async (id: string, payload: UpdateProjectPayload) => {
        await projectRepositoryProvider.updateProject(id, payload);
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) }),
            queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        ]);
    };

    const deleteProject = async (id: string) => {
        const message = await projectRepositoryProvider.deleteProject(id);
        queryClient.removeQueries({ queryKey: projectKeys.detail(id) });
        queryClient.removeQueries({ queryKey: projectKeys.tasks(id) });
        await queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
        return message;
    };

    const addTask = async (id: string, payload: ProjectTaskForm) => {
        await projectRepositoryProvider.addTask(id, payload);
        await queryClient.invalidateQueries({ queryKey: projectKeys.tasks(id) });
    };

    const getTask = (taskId: string) => projectRepositoryProvider.getTask(taskId);

    const updateTask = async (projectId: string, taskId: string, payload: UpdateTaskPayload) => {
        await projectRepositoryProvider.updateTask(taskId, payload);
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: projectKeys.task(taskId) }),
            queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) }),
        ]);
    };

    const deleteTask = async (projectId: string, taskId: string) => {
        const message = await projectRepositoryProvider.deleteTask(taskId);
        queryClient.removeQueries({ queryKey: projectKeys.task(taskId) });
        queryClient.removeQueries({ queryKey: projectKeys.comments(taskId) });
        await queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
        return message;
    };

    /** Server call only; pair with `moveTaskInCache` for an optimistic board update. */
    const changeTaskStatus = (taskId: string, status: TaskStatus) =>
        projectRepositoryProvider.changeTaskStatus(taskId, status);

    /**
     * Moves a task to the top of `status`'s column in the cached board.
     * Returns the previous board so a failed request can restore it.
     */
    const moveTaskInCache = async (projectId: string, taskId: string, status: TaskStatus) => {
        const key = projectKeys.tasks(projectId);
        await queryClient.cancelQueries({ queryKey: key });
        const previous = queryClient.getQueryData<TasksByStatus>(key);
        if (!previous) return previous;

        const task = Object.values(previous).flat().find((t) => t.id === taskId);
        if (!task || task.status === status) return previous;

        queryClient.setQueryData<TasksByStatus>(key, {
            ...previous,
            [task.status]: previous[task.status].filter((t) => t.id !== taskId),
            [status]: [{ ...task, status }, ...previous[status]],
        });
        return previous;
    };

    const restoreTasks = (projectId: string, previous: TasksByStatus | undefined) => {
        if (previous) queryClient.setQueryData(projectKeys.tasks(projectId), previous);
    };

    /** Refetches the board and any open task detail (its status may have changed). */
    const refreshTasks = (projectId: string) =>
        Promise.all([
            queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) }),
            queryClient.invalidateQueries({ queryKey: projectKeys.taskDetails() }),
        ]);

    const getTaskComments = (taskId: string) => projectRepositoryProvider.getTaskComments(taskId);

    const getComment = (commentId: string) => projectRepositoryProvider.getComment(commentId);

    const addComment = async (taskId: string, comment: string) => {
        const created = await projectRepositoryProvider.createComment(taskId, comment);
        queryClient.setQueryData<TaskComment[]>(projectKeys.comments(taskId), (previous) => previous && [...previous, created]);
        await queryClient.invalidateQueries({ queryKey: projectKeys.comments(taskId) });
        return created;
    };

    const updateComment = async (taskId: string, commentId: string, comment: string) => {
        const message = await projectRepositoryProvider.updateComment(commentId, comment);
        await queryClient.invalidateQueries({ queryKey: projectKeys.comments(taskId) });
        return message;
    };

    const deleteComment = async (taskId: string, commentId: string) => {
        const message = await projectRepositoryProvider.deleteComment(commentId);
        queryClient.setQueryData<TaskComment[]>(projectKeys.comments(taskId), (previous) =>
            previous?.filter((comment) => comment.id !== commentId),
        );
        await queryClient.invalidateQueries({ queryKey: projectKeys.comments(taskId) });
        return message;
    };

    return {
        getProjects,
        getProject,
        getProjectTasks,
        createProject,
        updateProject,
        deleteProject,
        addTask,
        getTask,
        updateTask,
        deleteTask,
        changeTaskStatus,
        moveTaskInCache,
        restoreTasks,
        refreshTasks,
        getTaskComments,
        getComment,
        addComment,
        updateComment,
        deleteComment,
    };
}
