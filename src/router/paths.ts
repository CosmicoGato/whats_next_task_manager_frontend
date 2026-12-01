export const paths = {
    root: '/',
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    confirmAccount: '/confirm-account',
    dashboard: '/dashboard',
} as const;

export const HOME_PATH = paths.dashboard;
export const LOGIN_PATH = paths.login;
export const CONFIRM_ACCOUNT_PATH = paths.confirmAccount;
