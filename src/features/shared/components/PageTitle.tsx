import type { ReactNode } from 'react';

type Props = {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
};

export function PageTitle({ title, subtitle, actions }: Props) {
    return (
        <div className="mb-8 flex flex-col gap-4 border-b border-mist-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-mist-800">
            <div className="flex flex-col gap-1.5">
                <h1 className="title">{title}</h1>
                {subtitle && <p className="text-sm text-mist-600 dark:text-mist-400">{subtitle}</p>}
            </div>
            {actions && <div className="flex gap-2">{actions}</div>}
        </div>
    );
}
