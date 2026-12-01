import { QueryClient } from '@tanstack/react-query';
import { DomainError } from '@/features/shared/domain/errors/errors';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            staleTime: 30_000,
            retry: (failureCount, error) => {
                if (error instanceof DomainError && error.status && error.status < 500) return false;
                return failureCount < 2;
            },
        },
    },
});
