import { z } from 'zod';

/** `owner` comes from the User entity; only the public fields are kept (unknown keys such as `password` are stripped). */
export const ProjectOwnerSchema = z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
});

export const ProjectSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    owner: ProjectOwnerSchema,
});

/** `GET /projects` → PaginatedMetaResponse + data. */
export const PaginatedProjectsSchema = z.object({
    data: z.array(ProjectSchema),
    total: z.number(),
    lastPage: z.number(),
    currentPage: z.number(),
});

export const TaskPrioritySchema = z.enum(['low', 'medium', 'high']);
export const TaskStatusSchema = z.enum(['pending', 'in_progress', 'finished']);

/** A board task (ProjectTaskResponse); also the shape of `GET /tasks/:id` (TaskResponse). */
export const ProjectTaskSchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    priority: TaskPrioritySchema,
    status: TaskStatusSchema,
    createdAt: z.string(),
    updatedAt: z.string(),
});

/** `GET /projects/getTasks/:id` → TasksByStatusResponse: tasks grouped by status. */
export const TasksByStatusSchema = z.object({
    pending: z.array(ProjectTaskSchema),
    in_progress: z.array(ProjectTaskSchema),
    finished: z.array(ProjectTaskSchema),
});

/** `PATCH /projects/:id` answers with TypeORM's UpdateResult. */
export const UpdateResultSchema = z.object({
    affected: z.number().optional(),
});

/** `DELETE /projects/:id` answers with a plain text message. */
export const ProjectMessageSchema = z.string();

/** `DELETE /tasks/:id` and `POST /tasks/changeStatus/:id` answer with a plain text message. */
export const TaskMessageSchema = z.string();

/** CommentResponse: `GET /tasks/getTaskComments/:id` (array), `POST /comments`, `GET /comments/:id`. */
export const TaskCommentSchema = z.object({
    id: z.string(),
    comment: z.string(),
    /** Author's name. */
    createdBy: z.string(),
    /** Author's id (the API spells it `createrId`). */
    createrId: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
});

export const TaskCommentsSchema = z.array(TaskCommentSchema);

/** `PATCH /comments/:id` and `DELETE /comments/:id` answer with a plain text message. */
export const CommentMessageSchema = z.string();
