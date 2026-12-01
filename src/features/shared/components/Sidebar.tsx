import { LogOut, X } from 'lucide-react';
import { env } from '@/config/env';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { useAuth } from '@/features/auth/auth';
import { selectSidebarOpen, setSidebarOpen } from '../slices/uiSlice';
import type { NavItem } from '../domain/types/navigation';
import { AppLogo } from './AppLogo';
import { NavItemLink } from './NavItemLink';
import { ThemeToggle } from './ThemeToggle';

export function Sidebar({ items }: { items: NavItem[] }) {
    const dispatch = useAppDispatch();
    const open = useAppSelector(selectSidebarOpen);
    const { user, signOut } = useAuth();

    const close = () => dispatch(setSidebarOpen(false));

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-40 flex h-full w-72 max-w-[85vw] flex-col border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:h-screen lg:max-w-none lg:translate-x-0 dark:border-gray-700 dark:bg-gray-900 ${
                open ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
            <div className="flex h-20 items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    <AppLogo />
                    <h1 className="font-semibold text-gray-900 dark:text-gray-100">{env.appName}</h1>
                </div>

                <button
                    type="button"
                    onClick={close}
                    aria-label="Cerrar menú"
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800"
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4">
                <ul className="space-y-2 pb-4">
                    {items.map((item) => (
                        <NavItemLink key={item.to} item={item} onNavigate={close} />
                    ))}
                </ul>
            </nav>

            <div className="border-t border-gray-200 p-4 dark:border-gray-700">
                <div className="flex items-center gap-3 rounded-xl p-2">
                    <p className="flex-1 truncate text-sm font-medium text-gray-900 dark:text-gray-100">{user?.id}</p>

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={signOut}
                        aria-label="Cerrar sesión"
                        title="Cerrar sesión"
                        className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-red-400"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
