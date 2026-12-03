import { LogOut, X } from 'lucide-react';
import { env } from '@/config/env';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { useAuth } from '@/features/auth/auth';
import { selectSidebarOpen, setSidebarOpen } from '../slices/uiSlice';
import type { NavItem } from '../domain/types/navigation';
import { AppLogo } from './AppLogo';
import { Avatar } from './Avatar';
import { NavItemLink } from './NavItemLink';
import { ThemeToggle } from './ThemeToggle';

export function Sidebar({ items }: { items: NavItem[] }) {
    const dispatch = useAppDispatch();
    const open = useAppSelector(selectSidebarOpen);
    const { user, signOut } = useAuth();

    const close = () => dispatch(setSidebarOpen(false));

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-40 flex h-full w-68 max-w-[85vw] flex-col border-r border-mist-200 bg-white transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:h-screen lg:max-w-none lg:translate-x-0 dark:border-mist-800 dark:bg-mist-900 ${
                open ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
            <div className="flex h-18 items-center justify-between gap-2 px-5">
                <div className="flex min-w-0 items-center gap-3">
                    <AppLogo size="sm" />
                    <span className="truncate font-display tracking-tight text-sm font-semibold text-mist-900 dark:text-mist-50">
                        {env.appName}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={close}
                    aria-label="Cerrar menú"
                    className="rounded-lg p-2 text-mist-500 hover:bg-mist-100 lg:hidden dark:text-mist-400 dark:hover:bg-mist-800"
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 pt-4" aria-label="Principal">
                <ul className="space-y-1 pb-4">
                    {items.map((item) => (
                        <NavItemLink key={item.to} item={item} onNavigate={close} />
                    ))}
                </ul>
            </nav>

            <div className="border-t border-mist-200 p-3 dark:border-mist-800">
                <div className="flex items-center gap-3 rounded-lg p-2">
                    {user && <Avatar name={user.name} size="sm" />}
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-mist-900 dark:text-mist-100">{user?.name}</p>
                        <p className="truncate text-xs text-mist-500 dark:text-mist-400">{user?.email}</p>
                    </div>

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={signOut}
                        aria-label="Cerrar sesión"
                        title="Cerrar sesión"
                        className="cursor-pointer rounded-lg p-2 text-mist-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-mist-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
