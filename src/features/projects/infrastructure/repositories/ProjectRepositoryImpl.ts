import type { ProjectDatasource } from '../../domain/datasources/ProjectDatasource';
import type { ProjectRepository } from '../../domain/repositories/ProjectRepository';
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

export class ProjectRepositoryImpl implements ProjectRepository {
    constructor(private readonly datasource: ProjectDatasource) {}

    getProjects(params: ProjectListParams): Promise<PaginatedProjects> {
        return this.datasource.getProjects(params);
    }

    getProject(id: string): Promise<Project> {
        return this.datasource.getProject(id);
    }

    createProject(payload: ProjectForm): Promise<Project> {
        return this.datasource.createProject(payload);
    }

    updateProject(id: string, payload: UpdateProjectPayload): Promise<void> {
        return this.datasource.updateProject(id, payload);
    }

    deleteProject(id: string): Promise<string> {
        return this.datasource.deleteProject(id);
    }

    getProjectTasks(id: string): Promise<TasksByStatus> {
        return this.datasource.getProjectTasks(id);
    }

    addTask(id: string, payload: ProjectTaskForm): Promise<void> {
        return this.datasource.addTask(id, payload);
    }

    getTask(taskId: string): Promise<ProjectTask> {
        return this.datasource.getTask(taskId);
    }

    updateTask(taskId: string, payload: UpdateTaskPayload): Promise<void> {
        return this.datasource.updateTask(taskId, payload);
    }

    deleteTask(taskId: string): Promise<string> {
        return this.datasource.deleteTask(taskId);
    }

    changeTaskStatus(taskId: string, status: TaskStatus): Promise<string> {
        return this.datasource.changeTaskStatus(taskId, status);
    }

    getTaskComments(taskId: string): Promise<TaskComment[]> {
        return this.datasource.getTaskComments(taskId);
    }

    getComment(commentId: string): Promise<TaskComment> {
        return this.datasource.getComment(commentId);
    }

    createComment(taskId: string, comment: string): Promise<TaskComment> {
        return this.datasource.createComment(taskId, comment);
    }

    updateComment(commentId: string, comment: string): Promise<string> {
        return this.datasource.updateComment(commentId, comment);
    }

    deleteComment(commentId: string): Promise<string> {
        return this.datasource.deleteComment(commentId);
    }
}
