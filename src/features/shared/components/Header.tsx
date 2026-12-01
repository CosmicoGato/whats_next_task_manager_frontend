import { Menu } from 'lucide-react';
import { env } from '@/config/env';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { selectSidebarOpen, setSidebarOpen } from '../slices/uiSlice';
import { AppLogo } from './AppLogo';

export function Header() {
    const dispatch = useAppDispatch();
    const open = useAppSelector(selectSidebarOpen);

    return (
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-4 lg:hidden dark:border-gray-700 dark:bg-gray-900">
            <button
                type="button"
                onClick={() => dispatch(setSidebarOpen(true))}
                aria-label="Abrir menú"
                aria-expanded={open}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
                <Menu size={22} />
            </button>

            <AppLogo size="sm" />
            <h1 className="font-semibold text-gray-900 dark:text-gray-100">{env.appName}</h1>
        </header>
    );
}
