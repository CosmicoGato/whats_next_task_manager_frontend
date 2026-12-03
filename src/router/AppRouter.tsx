import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConfirmAccount, ForgotPassword, Login, Register, ResetPassword } from '@/features/auth/auth';
import { Dashboard } from '@/features/dashboard/dashboard';
import { CreateProject, EditProject, ProjectDetail, Projects } from '@/features/projects/projects';
import { AppLayout, AuthLayout, NotFound } from '@/features/shared/shared';
import { GuestRoute } from './guards/GuestRoute';
import { PendingConfirmationRoute } from './guards/PendingConfirmationRoute';
import { ProtectedRoute } from './guards/ProtectedRoute';
import { navigation } from './navigation';
import { HOME_PATH, paths } from './paths';

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={paths.root} element={<Navigate to={HOME_PATH} replace />} />

                <Route element={<AuthLayout />}>
                    <Route element={<GuestRoute />}>
                        <Route path={paths.login} element={<Login />} />
                        <Route path={paths.register} element={<Register />} />
                        <Route path={paths.forgotPassword} element={<ForgotPassword />} />
                        <Route path={paths.resetPassword} element={<ResetPassword />} />
                    </Route>

                    <Route element={<PendingConfirmationRoute />}>
                        <Route path={paths.confirmAccount} element={<ConfirmAccount />} />
                    </Route>
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout navigation={navigation} />}>
                        <Route path={paths.dashboard} element={<Dashboard />} />
                        <Route path={paths.projects} element={<Projects />} />
                        <Route path={paths.newProject} element={<CreateProject />} />
                        <Route path={paths.projectDetail} element={<ProjectDetail />} />
                        <Route path={paths.editProject} element={<EditProject />} />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}
