import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AppLogo } from '../../components/AppLogo';

export function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-mist-50 px-6 py-12 dark:bg-mist-950">
            <div className="flex max-w-md flex-col items-center text-center">
                <AppLogo size="lg" />
                <p className="mt-8 font-mono text-sm font-semibold tracking-widest text-now-600 dark:text-now-400">
                    ERROR 404
                </p>
                <h1 className="title mt-3">Esta página no existe</h1>
                <p className="mt-3 text-mist-600 dark:text-mist-400">
                    Revisa la dirección o vuelve al inicio para seguir con tus proyectos.
                </p>
                <Link
                    to="/"
                    className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-plum-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-plum-800 dark:bg-plum-400 dark:text-plum-950 dark:hover:bg-plum-300"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Volver al inicio
                </Link>
            </div>
        </main>
    );
}
