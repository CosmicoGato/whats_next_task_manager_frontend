import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/features/auth/auth';
import { HOME_PATH, LOGIN_PATH } from '../paths';

/** Signed-in users whose account is not confirmed yet. */
export function PendingConfirmationRoute() {
    const { isAuthenticated, isConfirmed } = useAuth();

    if (!isAuthenticated) return <Navigate to={LOGIN_PATH} replace />;
    if (isConfirmed) return <Navigate to={HOME_PATH} replace />;

    return <Outlet />;
}
