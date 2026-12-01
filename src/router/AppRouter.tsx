import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Login, Register } from '@/features/auth/auth';
import { Dashboard } from '@/features/dashboard/dashboard';
import { AppLayout, AuthLayout, NotFound } from '@/features/shared/shared';
import { GuestRoute } from './guards/GuestRoute';
import { ProtectedRoute } from './guards/ProtectedRoute';
import { navigation } from './navigation';
import { HOME_PATH, paths } from './paths';

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={paths.root} element={<Navigate to={HOME_PATH} replace />} />

                <Route element={<GuestRoute />}>
                    <Route element={<AuthLayout />}>
                        <Route path={paths.login} element={<Login />} />
                        <Route path={paths.register} element={<Register />} />
                    </Route>
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout navigation={navigation} />}>
                        <Route path={paths.dashboard} element={<Dashboard />} />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}
