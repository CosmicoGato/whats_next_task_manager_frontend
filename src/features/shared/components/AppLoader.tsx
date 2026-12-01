import { AppLogo } from './AppLogo';

export function AppLoader({ label = 'Validando tu sesión…' }: { label?: string }) {
    return (
        <div role="status" className="grid min-h-screen place-items-center bg-mist-50 dark:bg-mist-950">
            <div className="flex flex-col items-center gap-4">
                <div className="motion-safe:animate-pulse">
                    <AppLogo size="lg" />
                </div>
                <p className="text-sm text-mist-500 dark:text-mist-400">{label}</p>
            </div>
        </div>
    );
}
