import { ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
    currentPage: number;
    lastPage: number;
    onChange: (page: number) => void;
};

const navButton =
    'inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg px-3 text-sm font-medium text-mist-700 ring-1 ring-inset ring-mist-200 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent dark:text-mist-300 dark:ring-mist-800 dark:hover:bg-mist-900';

export function Pagination({ currentPage, lastPage, onChange }: Props) {
    if (lastPage <= 1) return null;

    return (
        <nav aria-label="Paginación" className="mt-8 flex items-center justify-between gap-4">
            <button
                type="button"
                className={navButton}
                disabled={currentPage <= 1}
                onClick={() => onChange(currentPage - 1)}
            >
                <ChevronLeft size={16} aria-hidden="true" />
                Anterior
            </button>

            <p className="font-mono text-xs text-mist-500 dark:text-mist-400">
                Página <span className="font-semibold text-mist-900 dark:text-mist-100">{currentPage}</span> de {lastPage}
            </p>

            <button
                type="button"
                className={navButton}
                disabled={currentPage >= lastPage}
                onClick={() => onChange(currentPage + 1)}
            >
                Siguiente
                <ChevronRight size={16} aria-hidden="true" />
            </button>
        </nav>
    );
}
