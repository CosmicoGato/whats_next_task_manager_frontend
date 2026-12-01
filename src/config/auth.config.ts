const endpoints = {
    login: '/auth/login',
    register: '/auth/register',
    checkStatus: '/auth/check-status',
    confirmUser: '/auth/confirm-user',
    newToken: '/auth/new-token',
    newPasswordToken: '/auth/new-password-token',
    recoverPassword: '/auth/recover-password',
} as const;

export const authConfig = {
    endpoints,
    /** Endpoints where a 401 means "bad credentials", not "session expired". */
    publicEndpoints: [
        endpoints.login,
        endpoints.register,
        endpoints.newPasswordToken,
        endpoints.recoverPassword,
    ] as string[],
    storage: {
        tokenKey: 'AUTH_TOKEN',
        userKey: 'AUTH_USER',
    },
};
