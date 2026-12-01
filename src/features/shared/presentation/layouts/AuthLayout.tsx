import { Outlet } from 'react-router-dom';
import { env } from '@/config/env';
import { AppLogo } from '../../components/AppLogo';
import { ScheduleBoard } from '../../components/ScheduleBoard';
import { ThemeToggle } from '../../components/ThemeToggle';

export function AuthLayout() {
    return (
        <main className="grid min-h-screen lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <aside className="relative hidden overflow-hidden bg-plum-950 px-12 py-10 text-white lg:flex lg:flex-col xl:px-16">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-plum-700/30 blur-3xl"
                />

                <div className="relative flex items-center gap-3">
                    <AppLogo />
                    <span className="font-wide text-sm font-semibold">{env.appName}</span>
                </div>

                <div className="relative my-auto flex max-w-xl flex-col gap-10 py-12">
                    <div className="flex flex-col gap-5">
                        <h2 className="font-wide text-5xl leading-[1.02] font-extrabold xl:text-6xl">
                            ¿Qué sigue<span className="text-now-400">?</span>
                        </h2>
                        <p className="max-w-md text-base leading-relaxed text-plum-200/85">
                            Proyectos, responsables y fechas de entrega de todo tu equipo en un mismo tablero.
                        </p>
                    </div>

                    <ScheduleBoard />
                </div>
            </aside>

            <section className="flex min-h-screen flex-col bg-mist-50 px-5 py-6 sm:px-10 dark:bg-mist-950">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 lg:invisible">
                        <AppLogo size="sm" />
                        <span className="font-wide text-sm font-semibold">{env.appName}</span>
                    </div>
                    <ThemeToggle />
                </div>

                <div className="mx-auto flex w-full max-w-[26rem] flex-1 items-center py-10">
                    <Outlet />
                </div>
            </section>
        </main>
    );
}
