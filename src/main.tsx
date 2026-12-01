import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { setUnauthorizedHandler } from '@/config/http/axios';
import { queryClient } from '@/config/query/queryClient';
import { store } from '@/config/store/store';
import { logout } from '@/features/auth/auth';
import { AppProviders } from '@/app/AppProviders';
import { AppRouter } from '@/router/AppRouter';
import './index.css';

setUnauthorizedHandler(() => {
    queryClient.clear();
    store.dispatch(logout());
});

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppProviders>
            <AppRouter />
        </AppProviders>
    </StrictMode>,
);
