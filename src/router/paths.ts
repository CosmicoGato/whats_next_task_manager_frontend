export const paths = {
    root: '/',
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    confirmAccount: '/confirm-account',
    dashboard: '/dashboard',
    projects: '/projects',
    newProject: '/projects/new',
    projectDetail: '/projects/:projectId',
    editProject: '/projects/:projectId/edit',
} as const;

/** Builders for paths with params. */
export const toPath = {
    projectDetail: (projectId: string) => `/projects/${projectId}`,
    editProject: (projectId: string) => `/projects/${projectId}/edit`,
};

export const HOME_PATH = paths.dashboard;
export const LOGIN_PATH = paths.login;
export const CONFIRM_ACCOUNT_PATH = paths.confirmAccount;
