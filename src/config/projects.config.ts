export const projectsConfig = {
    endpoints: {
        projects: '/projects',
        project: (id: string) => `/projects/${id}`,
        projectTasks: (id: string) => `/projects/getTasks/${id}`,
        addTask: (id: string) => `/projects/addTask/${id}`,
        task: (taskId: string) => `/tasks/${taskId}`,
        changeTaskStatus: (taskId: string) => `/tasks/changeStatus/${taskId}`,
    },
    pageSize: 9,
} as const;
