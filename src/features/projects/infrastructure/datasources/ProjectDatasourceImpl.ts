import type { AxiosInstance } from 'axios';
import { projectsConfig } from '@/config/projects.config';
import { toDomainError } from '@/features/shared/infrastructure/utils/errors';
import { parseResponse } from '@/features/shared/infrastructure/utils/parseResponse';
import { ProjectDatasource } from '../../domain/datasources/ProjectDatasource';
import {
    CommentMessageSchema,
    PaginatedProjectsSchema,
    ProjectMessageSchema,
    ProjectSchema,
    ProjectTaskSchema,
    TaskCommentSchema,
    TaskCommentsSchema,
    TaskMessageSchema,
    TasksByStatusSchema,
    UpdateResultSchema,
} from '../../domain/schemas/schemas';
import type {
    PaginatedProjects,
    Project,
    ProjectForm,
    ProjectListParams,
    ProjectTaskForm,
    TasksByStatus,
    ProjectTask,
    TaskStatus,
    TaskComment,
    UpdateTaskPayload,
    UpdateProjectPayload,
} from '../../domain/types/types';

const { endpoints } = projectsConfig;

export class ProjectDatasourceImpl implements ProjectDatasource {
    constructor(private readonly api: AxiosInstance) {}

    private async request<T>(call: () => Promise<T>): Promise<T> {
        try {
            return await call();
        } catch (error) {
            throw toDomainError(error);
        }
    }

    getProjects(params: ProjectListParams): Promise<PaginatedProjects> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.projects, { params });
            return parseResponse(PaginatedProjectsSchema, data);
        });
    }

    getProject(id: string): Promise<Project> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.project(id));
            return parseResponse(ProjectSchema, data);
        });
    }

    createProject(payload: ProjectForm): Promise<Project> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.projects, payload);
            return parseResponse(ProjectSchema, data);
        });
    }

    updateProject(id: string, payload: UpdateProjectPayload): Promise<void> {
        return this.request(async () => {
            const { data } = await this.api.patch(endpoints.project(id), payload);
            parseResponse(UpdateResultSchema, data);
        });
    }

    deleteProject(id: string): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.delete(endpoints.project(id));
            return parseResponse(ProjectMessageSchema, data);
        });
    }

    getProjectTasks(id: string): Promise<TasksByStatus> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.projectTasks(id));
            return parseResponse(TasksByStatusSchema, data);
        });
    }

    addTask(id: string, payload: ProjectTaskForm): Promise<void> {
        return this.request(async () => {
            await this.api.post(endpoints.addTask(id), payload);
        });
    }

    getTask(taskId: string): Promise<ProjectTask> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.task(taskId));
            return parseResponse(ProjectTaskSchema, data);
        });
    }

    updateTask(taskId: string, payload: UpdateTaskPayload): Promise<void> {
        return this.request(async () => {
            const { data } = await this.api.patch(endpoints.task(taskId), payload);
            parseResponse(UpdateResultSchema, data);
        });
    }

    deleteTask(taskId: string): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.delete(endpoints.task(taskId));
            return parseResponse(TaskMessageSchema, data);
        });
    }

    changeTaskStatus(taskId: string, status: TaskStatus): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.changeTaskStatus(taskId), { status });
            return parseResponse(TaskMessageSchema, data);
        });
    }

    getTaskComments(taskId: string): Promise<TaskComment[]> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.taskComments(taskId));
            return parseResponse(TaskCommentsSchema, data);
        });
    }

    getComment(commentId: string): Promise<TaskComment> {
        return this.request(async () => {
            const { data } = await this.api.get(endpoints.comment(commentId));
            return parseResponse(TaskCommentSchema, data);
        });
    }

    createComment(taskId: string, comment: string): Promise<TaskComment> {
        return this.request(async () => {
            const { data } = await this.api.post(endpoints.comments, { taskId, comment });
            return parseResponse(TaskCommentSchema, data);
        });
    }

    updateComment(commentId: string, comment: string): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.patch(endpoints.comment(commentId), { comment });
            return parseResponse(CommentMessageSchema, data);
        });
    }

    deleteComment(commentId: string): Promise<string> {
        return this.request(async () => {
            const { data } = await this.api.delete(endpoints.comment(commentId));
            return parseResponse(CommentMessageSchema, data);
        });
    }
}
