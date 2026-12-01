import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/config/store/hooks';
import { selectSidebarOpen, setSidebarOpen } from '../../slices/uiSlice';
import type { NavItem } from '../../domain/types/navigation';
import { Header } from '../../components/Header';
import { Sidebar } from '../../components/Sidebar';

export function AppLayout({ navigation }: { navigation: NavItem[] }) {
    const dispatch = useAppDispatch();
    const sidebarOpen = useAppSelector(selectSidebarOpen);

    useEffect(() => {
        if (!sidebarOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') dispatch(setSidebarOpen(false));
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [sidebarOpen, dispatch]);

    return (
        <main className="h-screen overflow-hidden lg:grid lg:grid-cols-[auto_1fr]">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-plum-950/50 backdrop-blur-[2px] lg:hidden"
                    onClick={() => dispatch(setSidebarOpen(false))}
                    aria-hidden="true"
                />
            )}

            <Sidebar items={navigation} />

            <div className="flex h-full min-h-0 min-w-0 flex-col">
                <Header />
                <section className="min-h-0 flex-1 overflow-y-auto bg-mist-50 px-4 py-6 sm:px-8 sm:py-10 dark:bg-mist-950">
                    <Outlet />
                </section>
            </div>
        </main>
    );
}
