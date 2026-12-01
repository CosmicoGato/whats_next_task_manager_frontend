import { useAuth } from '@/features/auth/auth';
import { Avatar, PageTitle } from '@/features/shared/shared';

export function Dashboard() {
    const { user } = useAuth();
    if (!user) return null;

    const firstName = user.name.trim().split(/\s+/)[0];

    return (
        <div className="mx-auto max-w-5xl">
            <PageTitle title={`Hola, ${firstName}`} subtitle="Este es el resumen de tu cuenta." />

            <section className="card flex items-center gap-4">
                <Avatar name={user.name} />
                <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{user.name}</p>
                    <p className="truncate text-sm text-mist-600 dark:text-mist-400">{user.email}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    Cuenta confirmada
                </span>
            </section>
        </div>
    );
}
