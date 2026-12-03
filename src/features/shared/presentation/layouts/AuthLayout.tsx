import { Outlet } from 'react-router-dom';
import { env } from '@/config/env';
import { AppLogo } from '../../components/AppLogo';
import { ThemeToggle } from '../../components/ThemeToggle';
import { AuthIllustration } from './AuthIllustration';

export function AuthLayout() {
    return (
        <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-mist-50 dark:bg-mist-950">
            <AuthIllustration
                variant="board"
                className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden w-[min(30vw,30rem)] xl:block"
            />
            <AuthIllustration
                variant="steps"
                className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-[min(30vw,30rem)] xl:block"
            />

            <div className="flex justify-end px-5 pt-5 sm:px-8">
                <ThemeToggle />
            </div>

            <div className="flex flex-1 items-start justify-center px-4 pt-2 pb-12 sm:items-center sm:pt-0">
                <div className="w-full max-w-[28rem] rounded-xl bg-white px-6 pt-9 pb-6 shadow-[0_0_14px_rgba(29,18,51,0.09)] sm:px-10 dark:bg-mist-900 dark:shadow-none dark:ring-1 dark:ring-mist-800">
                    <div className="mb-7 flex items-center justify-center gap-3">
                        <AppLogo />
                        <span className="font-display text-xl font-extrabold whitespace-nowrap tracking-tight text-plum-700 dark:text-plum-200">
                            {env.appName}
                        </span>
                    </div>

                    <Outlet />

                    <footer className="mt-7 border-t border-mist-200 pt-5 text-center text-xs text-mist-500 dark:border-mist-800 dark:text-mist-400">
                        Una cuenta para todos los proyectos de tu equipo.
                    </footer>
                </div>
            </div>
        </main>
    );
}
