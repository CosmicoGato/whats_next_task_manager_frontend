import { useQuery } from '@tanstack/react-query';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { SESSION_QUERY_KEY, useAuth } from '@/features/auth/auth';
import { AppLoader } from '@/features/shared/shared';
import { CONFIRM_ACCOUNT_PATH, LOGIN_PATH } from '../paths';

export function ProtectedRoute() {
    const { isAuthenticated, isConfirmed, refreshSession } = useAuth();
    const location = useLocation();

    // Validates the stored token once per app load and renews it (JWT lasts 2h).
    // A 401 is handled by the axios interceptor, which logs the user out.
    const session = useQuery({
        queryKey: SESSION_QUERY_KEY,
        queryFn: refreshSession,
        enabled: isAuthenticated && isConfirmed,
        staleTime: Infinity,
        gcTime: Infinity,
    });

    if (!isAuthenticated) {
        return <Navigate to={LOGIN_PATH} replace state={{ from: location }} />;
    }

    if (!isConfirmed) {
        return <Navigate to={CONFIRM_ACCOUNT_PATH} replace />;
    }

    if (session.isPending) return <AppLoader />;

    return <Outlet />;
}
