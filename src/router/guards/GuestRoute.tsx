import { Navigate, Outlet, useLocation, type Location } from 'react-router-dom';
import { useAuth } from '@/features/auth/auth';
import { HOME_PATH } from '../paths';

export function GuestRoute() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (isAuthenticated) {
        const from = (location.state as { from?: Location } | null)?.from;
        const target = from ? `${from.pathname}${from.search}${from.hash}` : HOME_PATH;
        return <Navigate to={target} replace />;
    }

    return <Outlet />;
}
