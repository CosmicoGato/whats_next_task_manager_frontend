import { useQueryClient } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { login, logout, selectAuthUser } from '../../slices/authSlice';
import { authRepositoryProvider } from '../providers/authRepositoryProvider';
import type { AuthUser, LoginForm, RegisterPayload, ResetPasswordPayload } from '../../domain/types/types';

/** Query key of the session check (`GET /auth/check-status`) run when entering protected routes. */
export const SESSION_QUERY_KEY = ['auth', 'session'] as const;

export function useAuth() {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();
    const user = useAppSelector(selectAuthUser);

    const setUser = (authUser: AuthUser) => {
        dispatch(login(authUser));
        // A fresh token was just issued: no need to re-validate it on the next protected route.
        if (authUser.isConfirmed) queryClient.setQueryData(SESSION_QUERY_KEY, authUser);
        return authUser;
    };

    const signIn = async (payload: LoginForm) => setUser(await authRepositoryProvider.login(payload));

    const signUp = async (payload: RegisterPayload) => setUser(await authRepositoryProvider.register(payload));

    const refreshSession = async () => setUser(await authRepositoryProvider.checkStatus());

    const confirmAccount = async (token: string) => {
        const { user: authUser, message } = await authRepositoryProvider.confirmAccount(token);
        setUser(authUser);
        return message;
    };

    const resendConfirmationToken = () => authRepositoryProvider.resendConfirmationToken();

    const requestPasswordReset = (email: string) => authRepositoryProvider.requestPasswordReset(email);

    const resetPassword = (payload: ResetPasswordPayload) => authRepositoryProvider.resetPassword(payload);

    const signOut = () => {
        authRepositoryProvider.logout();
        queryClient.clear();
        dispatch(logout());
    };

    return {
        user,
        isAuthenticated: user !== null,
        isConfirmed: user?.isConfirmed ?? false,
        signIn,
        signUp,
        refreshSession,
        confirmAccount,
        resendConfirmationToken,
        requestPasswordReset,
        resetPassword,
        signOut,
    };
}
