import { useAuth } from '@/features/auth/auth';
import { PageTitle } from '@/features/shared/shared';

export function Dashboard() {
    const { user } = useAuth();

    return (
        <div className="mx-auto max-w-5xl">
            <PageTitle title="Dashboard" />
            <section className="card">
                <pre className="overflow-x-auto rounded-lg bg-gray-100 p-3 text-xs dark:bg-gray-800">
                    {JSON.stringify(user, null, 2)}
                </pre>
            </section>
        </div>
    );
}
