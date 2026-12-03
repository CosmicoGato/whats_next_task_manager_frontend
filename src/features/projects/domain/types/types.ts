import type { z } from 'zod';
import type {
    PaginatedProjectsSchema,
    ProjectSchema,
    ProjectTaskSchema,
    TaskPrioritySchema,
    TasksByStatusSchema,
    TaskStatusSchema,
    TaskCommentSchema,
} from '../schemas/schemas';

export type Project = z.infer<typeof ProjectSchema>;
export type PaginatedProjects = z.infer<typeof PaginatedProjectsSchema>;
export type ProjectTask = z.infer<typeof ProjectTaskSchema>;
export type TaskPriority = z.infer<typeof TaskPrioritySchema>;
export type TaskStatus = z.infer<typeof TaskStatusSchema>;
export type TasksByStatus = z.infer<typeof TasksByStatusSchema>;
export type TaskComment = z.infer<typeof TaskCommentSchema>;

export type ProjectListParams = {
    page: number;
    limit: number;
};

/** Body of `POST /projects` (CreateProjectDto). */
export type ProjectForm = {
    name: string;
    description: string;
};

/** Body of `PATCH /projects/:id` (UpdateProjectDto). */
export type UpdateProjectPayload = Partial<ProjectForm>;

/** Body of `POST /projects/addTask/:id` (CreateTaskDto). */
export type ProjectTaskForm = {
    title: string;
    description: string;
    priority: TaskPriority;
};

/** Body of `PATCH /tasks/:id` (UpdateTaskDto). */
export type UpdateTaskPayload = Partial<ProjectTaskForm>;

/** Comment text: the editable part of CreateCommentDto / UpdateCommentDto (`taskId` is sent apart). */
export type TaskCommentForm = {
    comment: string;
};
