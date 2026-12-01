import { useQueryClient } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { login, logout, selectAuthUser } from '../../slices/authSlice';
import { authRepositoryProvider } from '../providers/authRepositoryProvider';
import type { AuthUser, LoginForm, RegisterForm } from '../../domain/types/types';

export function useAuth() {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();
    const user = useAppSelector(selectAuthUser);

    const signIn = async (payload: LoginForm): Promise<AuthUser> => {
        const authUser = await authRepositoryProvider.login(payload);
        dispatch(login(authUser));
        return authUser;
    };

    const signUp = async (payload: RegisterForm): Promise<AuthUser> => {
        const authUser = await authRepositoryProvider.register(payload);
        dispatch(login(authUser));
        return authUser;
    };

    const signOut = () => {
        authRepositoryProvider.logout();
        queryClient.clear();
        dispatch(logout());
    };

    return {
        user,
        isAuthenticated: user !== null,
        signIn,
        signUp,
        signOut,
    };
}
