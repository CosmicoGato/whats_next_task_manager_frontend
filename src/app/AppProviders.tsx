import type { ReactNode } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/config/query/queryClient';
import { store } from '@/config/store/store';
import { NotificationProvider, ThemedToaster, ThemeProvider } from '@/features/shared/shared';

export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider>
            <NotificationProvider container={<ThemedToaster />}>
                <QueryClientProvider client={queryClient}>
                    <ReduxProvider store={store}>{children}</ReduxProvider>
                </QueryClientProvider>
            </NotificationProvider>
        </ThemeProvider>
    );
}
