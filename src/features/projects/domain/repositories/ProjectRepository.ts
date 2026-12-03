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
} from '../types/types';

export abstract class ProjectRepository {
    abstract getProjects(params: ProjectListParams): Promise<PaginatedProjects>;
    abstract getProject(id: string): Promise<Project>;
    abstract createProject(payload: ProjectForm): Promise<Project>;
    abstract updateProject(id: string, payload: UpdateProjectPayload): Promise<void>;
    abstract deleteProject(id: string): Promise<string>;
    abstract getProjectTasks(id: string): Promise<TasksByStatus>;
    abstract addTask(id: string, payload: ProjectTaskForm): Promise<void>;
    abstract getTask(taskId: string): Promise<ProjectTask>;
    abstract updateTask(taskId: string, payload: UpdateTaskPayload): Promise<void>;
    abstract deleteTask(taskId: string): Promise<string>;
    abstract changeTaskStatus(taskId: string, status: TaskStatus): Promise<string>;
    abstract getTaskComments(taskId: string): Promise<TaskComment[]>;
    abstract getComment(commentId: string): Promise<TaskComment>;
    abstract createComment(taskId: string, comment: string): Promise<TaskComment>;
    abstract updateComment(commentId: string, comment: string): Promise<string>;
    abstract deleteComment(commentId: string): Promise<string>;
}
