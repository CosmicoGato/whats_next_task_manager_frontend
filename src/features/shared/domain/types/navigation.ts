import type { ComponentType } from 'react';

export type NavItem = {
    to: string;
    label: string;
    icon: ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
    end?: boolean;
};
