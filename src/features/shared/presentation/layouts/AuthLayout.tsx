import { Outlet } from 'react-router-dom';

export function AuthLayout() {
    return (
        <main className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-800 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950">
            <Outlet />
        </main>
    );
}
