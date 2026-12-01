import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';

export function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-6 py-12 dark:bg-gray-950">
            <div className="max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                    <SearchX className="h-10 w-10" />
                </div>
                <p className="mt-8 text-6xl font-bold text-gray-900 dark:text-gray-100">404</p>
                <h2 className="mt-3 text-2xl font-semibold text-gray-800 dark:text-gray-200">Página no encontrada</h2>
                <p className="mt-3 text-gray-500 dark:text-gray-400">La página que intentas visitar no existe o fue movida.</p>
                <Link
                    to="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}
