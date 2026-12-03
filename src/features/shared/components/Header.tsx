import { Menu } from 'lucide-react';
import { env } from '@/config/env';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { selectSidebarOpen, setSidebarOpen } from '../slices/uiSlice';
import { AppLogo } from './AppLogo';

export function Header() {
    const dispatch = useAppDispatch();
    const open = useAppSelector(selectSidebarOpen);

    return (
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-mist-200 bg-white px-4 lg:hidden dark:border-mist-800 dark:bg-mist-900">
            <button
                type="button"
                onClick={() => dispatch(setSidebarOpen(true))}
                aria-label="Abrir menú"
                aria-expanded={open}
                className="rounded-lg p-2 text-mist-600 hover:bg-mist-100 dark:text-mist-300 dark:hover:bg-mist-800"
            >
                <Menu size={22} />
            </button>

            <AppLogo size="sm" />
            <span className="truncate font-display tracking-tight text-sm font-semibold text-mist-900 dark:text-mist-50">{env.appName}</span>
        </header>
    );
}
