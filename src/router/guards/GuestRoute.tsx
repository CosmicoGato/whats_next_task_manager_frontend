import { Navigate, Outlet, useLocation, type Location } from 'react-router-dom';
import { useAuth } from '@/features/auth/auth';
import { CONFIRM_ACCOUNT_PATH, HOME_PATH } from '../paths';

export function GuestRoute() {
    const { isAuthenticated, isConfirmed } = useAuth();
    const location = useLocation();

    if (isAuthenticated && !isConfirmed) {
        return <Navigate to={CONFIRM_ACCOUNT_PATH} replace state={location.state} />;
    }

    if (isAuthenticated) {
        const from = (location.state as { from?: Location } | null)?.from;
        const target = from ? `${from.pathname}${from.search}${from.hash}` : HOME_PATH;
        return <Navigate to={target} replace />;
    }

    return <Outlet />;
}
